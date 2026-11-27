"""
Test utility for the VIT Shuttle AWS Pipeline
Usage:
    python test_aws_pipeline.py --url https://<api-id>.execute-api.<region>.amazonaws.com/telemetry
"""

import sys
import json
import urllib.request
import urllib.error

def test_api_endpoint(api_url):
    print(f"\n==========================================")
    print(f"Testing AWS API Gateway Endpoint:")
    print(f"{api_url}")
    print(f"==========================================\n")
    
    req = urllib.request.Request(
        api_url, 
        headers={'User-Agent': 'VITShuttleTester/1.0'}
    )
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            status = response.status
            body = response.read().decode('utf-8')
            print(f"Status Code: {status} OK")
            
            try:
                data = json.loads(body)
                print(f"Items returned from DynamoDB ShuttleTelemetry table:")
                print(json.dumps(data, indent=2))
                
                if isinstance(data, dict) and len(data) == 0:
                    print("\n[NOTE] Table is currently empty. Use the AWS IoT Core MQTT test client to publish sample telemetry!")
                else:
                    print(f"\n[SUCCESS] Successfully connected and retrieved live telemetry for {len(data)} shuttle(s)!")
            except json.JSONDecodeError:
                print("Raw Response:", body)
                
    except urllib.error.HTTPError as e:
        print(f"[ERROR] HTTP Error {e.code}: {e.reason}")
        print(e.read().decode('utf-8'))
    except urllib.error.URLError as e:
        print(f"[ERROR] Connection Failed: {e.reason}")

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--url' and len(sys.argv) > 2:
        url = sys.argv[2]
    else:
        url = input("Enter your AWS API Gateway Endpoint URL (from CloudFormation Outputs): ").strip()
        
    if url:
        test_api_endpoint(url)
    else:
        print("Error: No URL provided.")
