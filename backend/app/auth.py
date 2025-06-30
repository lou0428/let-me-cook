from flask import Blueprint, jsonify, request, redirect, make_response

auth = Blueprint('auth', __name__)