import safety_util
import datetime
import mysql.connector
from mysql.connector import pooling
import iniconfig
import sqlite3

# try:
#     connection_pool = pooling.MySQLConnectionPool(
#         pool_name='let_me_cook_ai_mysql_pool',
#         pool_size=10,
#         pool_reset_session=True,
#         host=iniconfig.get_config('db', 'mysql_host'),
#         user=iniconfig.get_config('db', 'mysql_user'),
#         password=iniconfig.get_config('db', 'mysql_password'),
#         database=iniconfig.get_config('db', 'mysql_db')
#     )
# except mysql.connector.Error as e:
#     print(e)

def request_curcon():
    # conn_obj = connection_pool.get_connection()
    # cur_obj = conn_obj.cursor(dictionary=True)

    conn_obj = sqlite3.connect(
        iniconfig.get_config('db', 'sqlite_db'),
        isolation_level=None,
        detect_types=sqlite3.PARSE_DECLTYPES | sqlite3.PARSE_COLNAMES
    )
    cur_obj = conn_obj.cursor()
    return conn_obj, cur_obj

def retire_cursor(conn, cur):
    cur.close()
    conn.close()