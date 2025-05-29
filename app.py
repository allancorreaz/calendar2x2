from flask import Flask, render_template, request, jsonify
from datetime import datetime, timedelta

app = Flask(__name__)
DEFAULT_START_DATE = "2025-06-10"

@app.route("/", methods=["GET", "POST"])
def index():
    start_date = request.form.get("start_date", DEFAULT_START_DATE)
    return render_template("index.html", start_date=start_date)

@app.route("/get-events")
def get_events():
    start_date_str = request.args.get("start_date", DEFAULT_START_DATE)
    start_date = datetime.strptime(start_date_str, "%Y-%m-%d")
    end_date = datetime.today() + timedelta(days=365 * 5)

    current_date = start_date
    work = True
    events = []

    while current_date <= end_date:
        for _ in range(2):  # dois dias trabalho ou folga
            if current_date > end_date:
                break
            events.append({
                "title": "Trabalho" if work else "Folga",
                "start": current_date.strftime("%Y-%m-%d"),
                "allDay": True,
                "color": "#ff4d4d" if work else "#33cc33"
            })
            current_date += timedelta(days=1)
        work = not work

    return jsonify(events)

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)
