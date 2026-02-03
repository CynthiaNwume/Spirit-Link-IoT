import psutil
import os
import time
import random # 1. Import random for simulation
import platform
from flask import Flask
from flask_socketio import SocketIO

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

def get_cpu_temp():
    """
    Checks the OS first. Only runs vcgencmd on Linux (Pi).
    Otherwise, returns a simulated value for Mac/Windows.
    """
    # 2. Check if we are NOT on Linux (Mac is 'Darwin')
    if platform.system() != "Linux":
        # Returns a stable 'simulated' temperature so the terminal stays clean
        return str(random.randint(42, 48))

    try:
        # This only runs if we are on a Linux system (like the Pi)
        res = os.popen('vcgencmd measure_temp').readline()
        return res.replace("temp=","").replace("'C\n","")
    except:
        return "0.0"

def background_vitals_thread():
    while True:
        # psutil works on Mac, so CPU and RAM will be real!
        vitals = {
            "cpu": psutil.cpu_percent(interval=1),
            "ram": psutil.virtual_memory().percent,
            "temp": get_cpu_temp(),
            "timestamp": time.strftime("%H:%M:%S")
        }
        socketio.emit('telemetry_update', vitals)
        socketio.sleep(2)

@socketio.on('connect')
def handle_connect():
    print("OPERATOR CONNECTED: DATA STREAM INITIALIZED")

if __name__ == '__main__':
    socketio.start_background_task(background_vitals_thread)
    # Using 5001 to avoid the Mac AirPlay conflict
    socketio.run(app, host='0.0.0.0', port=5001)