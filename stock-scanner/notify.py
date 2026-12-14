"""Đẩy thông báo điện thoại qua ntfy.sh. Tên kênh lấy từ biến môi trường NTFY_TOPIC (secret của repo)."""
import os
import requests

TOPIC = os.environ.get("NTFY_TOPIC", "")


def send(title: str, body: str, priority: int = 3, click: str | None = None, tags: list[str] | None = None) -> bool:
    if not TOPIC:
        print("[ntfy tắt]", title, "|", body)
        return False
    try:
        r = requests.post("https://ntfy.sh/", json={"topic": TOPIC, "title": title, "message": body, "priority": priority,
                                                     "click": click or "https://cindysalon.at/stock/", "tags": tags or []}, timeout=30)
        print("ntfy", r.status_code, title)
        return r.ok
    except Exception as e:
        print("ntfy lỗi", e)
        return False
