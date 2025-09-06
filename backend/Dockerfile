FROM python:3.11

WORKDIR /app
ENV PYTHONUNBUFFERED=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 9091
CMD ["python", "manage.py", "runserver", "0.0.0.0:9091"]
