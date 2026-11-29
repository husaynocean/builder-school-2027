# week00/day2/hello.py
import sys
from datetime import date

name = sys.argv[1] if len(sys.argv) > 1 else "builder"
print(f"Hello, {name}! Today is {date.today().isoformat()}.")
print(f"Running on Python {sys.version.split()[0]} ({sys.platform})")