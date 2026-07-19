from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

FILE_UCAPAN = "ucapan.json"

# baca data yang sudah ada, kalau belum ada file, mulai dari list kosong
def load_ucapan():
    if os.path.exists(FILE_UCAPAN):
        with open(FILE_UCAPAN, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def save_ucapan(data):
    with open(FILE_UCAPAN, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

# endpoint untuk MENGIRIM ucapan baru
@app.route("/ucapan", methods=["POST"])
def tambah_ucapan():
    data = request.json
    nama = data.get("nama")
    alamat = data.get("alamat")
    pesan = data.get("pesan")

    semua_ucapan = load_ucapan()
    semua_ucapan.append({"nama": nama, "alamat": alamat, "pesan": pesan})
    save_ucapan(semua_ucapan)

    return jsonify({"status": "sukses"})

# endpoint untuk MENGAMBIL semua ucapan (buat ditampilkan)
@app.route("/ucapan", methods=["GET"])
def ambil_ucapan():
    return jsonify(load_ucapan())

if __name__ == "__main__":
    app.run(debug=True, port=5000)