import configparser

config = configparser.ConfigParser()
config.read('config.ini')

def get_config(section, key):
    return config[section][key] if section in config and key in config[section] else None

def get_db_config():
    return {
        'host': get_config('db', 'mysql_host'),
        'user': get_config('db', 'mysql_user'),
        'password': get_config('db', 'mysql_password'),
        'database': get_config('db', 'mysql_db')
    }