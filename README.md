# 🎬 HLS Video Streaming App

Ứng dụng streaming video sử dụng HLS (HTTP Live Streaming) với Node.js và FFmpeg.

## 📋 Mục lục

- [Giới thiệu](#giới-thiệu)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Hướng dẫn sử dụng](#hướng-dẫn-sử-dụng)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Giải thích công nghệ](#giải-thích-công-nghệ)

## 🎯 Giới thiệu

Dự án này demo cách streaming video sử dụng giao thức HLS, cho phép:

- Phát video qua HTTP với adaptive bitrate
- Chia video thành các segment nhỏ để streaming hiệu quả
- Hỗ trợ đa nền tảng (web, mobile)

## 💻 Yêu cầu hệ thống

- **Node.js** (v14 trở lên)
- **FFmpeg** (để encode video sang HLS)
- **npm** hoặc **yarn**

## 🚀 Cài đặt

### Bước 1: Cài đặt FFmpeg

**Trên macOS:**

```bash
brew install ffmpeg
```

**Trên Ubuntu/Debian:**

```bash
sudo apt update
sudo apt install ffmpeg
```

**Trên Windows:**

- Download từ [ffmpeg.org](https://ffmpeg.org/download.html)
- Thêm vào PATH

### Bước 2: Clone hoặc tạo dự án

```bash
mkdir app-stream
cd app-stream
```

### Bước 3: Cài đặt dependencies

```bash
npm install express
```

### Bước 4: Tạo cấu trúc thư mục

```bash
mkdir -p videos hls public scripts
```

### Bước 5: Tạo các file

**1. Tạo `server.js`:**

**2. Tạo `public/index.html`:**

**3. Tạo `scripts/encode-hls.sh`:**

## 📖 Hướng dẫn sử dụng

### Bước 1: Chuẩn bị video

Đặt file video của bạn vào thư mục `videos/` với tên `sample.mp4`:

```bash
# Ví dụ: copy video vào thư mục
cp /path/to/your/video.mp4 videos/sample.mp4
```

### Bước 2: Encode video sang HLS

```bash
bash scripts/encode-hls.sh
```

**Lưu ý:** Quá trình này sẽ:

- Đọc file `videos/sample.mp4`
- Tạo file playlist `hls/index.m3u8`
- Tạo các segment video (.ts files) trong thư mục `hls/`

### Bước 3: Chạy server

```bash
node server.js
```

Bạn sẽ thấy thông báo:

```
🔥 HLS Server running at http://localhost:3000
```

### Bước 4: Mở trình duyệt

Truy cập: **http://localhost:3000**

Video sẽ tự động phát bằng HLS player!

## 📁 Cấu trúc dự án

```
app-stream/
├── node_modules/          # Dependencies
├── public/
│   └── index.html        # Frontend HTML
├── videos/
│   └── sample.mp4        # Video gốc
├── hls/
│   ├── index.m3u8        # HLS playlist
│   └── *.ts              # Video segments
├── scripts/
│   └── encode-hls.sh     # Script encode HLS
├── server.js             # Express server
├── package.json          # NPM config
└── README.md             # File này
```

## 🔧 Giải thích công nghệ

### HLS (HTTP Live Streaming)

- Giao thức streaming do Apple phát triển
- Chia video thành các segment nhỏ (thường 6-10 giây)
- Sử dụng file `.m3u8` (playlist) để liệt kê các segment
- Hỗ trợ adaptive bitrate (tự động điều chỉnh chất lượng theo băng thông)

### FFmpeg Parameters

- `-profile:v baseline`: Profile H.264 tương thích rộng
- `-level 3.0`: Level codec
- `-hls_time 6`: Độ dài mỗi segment (6 giây)
- `-hls_list_size 0`: Giữ tất cả segment trong playlist
- `-f hls`: Format output là HLS

### HLS.js

- Thư viện JavaScript để phát HLS trên trình duyệt
- Hỗ trợ các trình duyệt không có native HLS (như Chrome, Firefox)
- Safari có hỗ trợ HLS native

## 🎓 Mở rộng

### Thêm nhiều chất lượng (Adaptive Bitrate)

Sửa `scripts/encode-hls.sh`:

```bash
ffmpeg -i videos/sample.mp4 \
  -filter_complex \
  "[0:v]split=3[v1][v2][v3]; \
   [v1]scale=w=640:h=360[v1out]; \
   [v2]scale=w=1280:h=720[v2out]; \
   [v3]scale=w=1920:h=1080[v3out]" \
  -map "[v1out]" -b:v:0 800k -map "[v2out]" -b:v:1 2800k -map "[v3out]" -b:v:2 5000k \
  -var_stream_map "v:0 v:1 v:2" \
  -master_pl_name master.m3u8 \
  -f hls -hls_time 6 -hls_list_size 0 \
  hls/stream_%v.m3u8
```

### Thêm script vào package.json

```json
{
  "scripts": {
    "start": "node server.js",
    "encode": "bash scripts/encode-hls.sh"
  }
}
```

Sau đó chạy:

```bash
npm run encode
npm start
```

## 📝 Troubleshooting

### Lỗi "ffmpeg: command not found"

- Cài đặt FFmpeg theo hướng dẫn ở trên

### Video không phát

- Kiểm tra thư mục `hls/` có file `.m3u8` và `.ts` không
- Mở DevTools (F12) xem console có lỗi gì
- Đảm bảo server đang chạy

### Port 3000 đã được sử dụng

Đổi PORT trong `server.js`:

```javascript
const PORT = 3001; // Hoặc port khác
```

## 📄 License

MIT

---
