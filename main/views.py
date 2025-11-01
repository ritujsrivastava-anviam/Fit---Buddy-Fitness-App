from django.shortcuts import render
from django.http import JsonResponse
from datetime import datetime

activity_log = []

def home(request):
    return render(request, 'index.html', {'activities': activity_log})

def log_activity(request):
    if request.method == 'POST':
        activity = request.POST.get('activity')
        if activity:
            activity_log.append({'activity': activity, 'time': datetime.now().strftime("%H:%M:%S")})
    return JsonResponse({'status': 'ok', 'activities': activity_log})
