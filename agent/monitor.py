import psutil
import time
import requests

BACKEND_URL = "http://localhost:5000/metrics"

while True:
    data = {
        "cpu": psutil.cpu_percent(),
        "memory": psutil.virtual_memory().percent,
        "disk": psutil.disk_usage('/').percent
    }

    try:
        res = requests.post(BACKEND_URL, json=data)
        print("Sent:", data)
    except:
        print("Error sending data")

    time.sleep(2)