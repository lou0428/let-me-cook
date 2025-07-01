import bcrypt
import secrets
from cuid2 import Cuid

cuid_generator = Cuid(length=15)

def hash_password(password):
    hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    return hash.decode('utf-8')

def check_password(password, hashed_password):
    return bcrypt.checkpw(password.encode('utf-8'), hashed_password.encode('utf-8'))

def generate_cuid():
    return cuid_generator.generate()

def generate_secret():
    return secrets.token_urlsafe(32)