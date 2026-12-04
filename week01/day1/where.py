import shutil
import sys

name = sys.argv[1] if len(sys.argv) > 1 else "node"
print(shutil.which(name) or f"{name} not found")