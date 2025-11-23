import http.server
import socketserver
import json
import time
from urllib.parse import urlparse, parse_qs

PORT = 8081
MESSAGES = []

class NexusHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Serve API endpoint
        if self.path.startswith('/api/messages'):
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            # Disable caching for API
            self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
            self.end_headers()
            self.wfile.write(json.dumps(MESSAGES).encode())
        else:
            # Serve static files with no-cache headers to prevent issues
            self.send_response(200)
            # We need to manually handle file serving if we override do_GET, 
            # or just call super().do_GET() but we can't easily add headers there without more work.
            # Simpler approach: Just use super but add a hook if possible. 
            # Actually, SimpleHTTPRequestHandler sends headers in send_head().
            # Let's just rely on the new port to bust cache for now.
            super().do_GET()

    def end_headers(self):
        # Add CORS and Cache-Control headers to ALL responses
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

    def do_POST(self):
        # Handle Slack Webhook
        if self.path.startswith('/webhooks/slack'):
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data)
                
                # Transform Slack payload to Nexus Message
                # Expecting simple payload: {"event": {"text": "...", "user": "...", "type": "message"}}
                event = data.get('event', {})
                
                new_message = {
                    "id": str(int(time.time() * 1000)),
                    "platform": "slack",
                    "sender": event.get('user', 'Unknown Slack User'),
                    "content": event.get('text', ''),
                    "timestamp": datetime_now_iso(),
                    "isRead": False,
                    "type": "mention" if "@" in event.get('text', '') else "dm"
                }
                
                MESSAGES.insert(0, new_message) # Add to top
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok"}).encode())
                
            except Exception as e:
                print(f"Error processing webhook: {e}")
                self.send_response(400)
                self.end_headers()
        else:
            self.send_error(404)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

def datetime_now_iso():
    from datetime import datetime
    return datetime.now().isoformat()

print(f"Nexus Server running at http://localhost:{PORT}")
print(f" - App: http://localhost:{PORT}/index.html")
print(f" - API: http://localhost:{PORT}/api/messages")
print(f" - Webhook: http://localhost:{PORT}/webhooks/slack")

with socketserver.TCPServer(("", PORT), NexusHandler) as httpd:
    httpd.allow_reuse_address = True
    httpd.serve_forever()
