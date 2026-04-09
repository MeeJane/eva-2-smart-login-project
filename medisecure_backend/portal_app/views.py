from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response


from .models import PatientProfile


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def dashboard(request):
    try:
        profile = PatientProfile.objects.get(user=request.user)

        return Response(
            {
                "username": request.user.username,
                "full_name": profile.full_name,
                "age": profile.age,
                "blood_group": profile.blood_group,
                "condition": profile.condition,
            }
        )

    except PatientProfile.DoesNotExist:
        return Response({"error": "Profile not found"}, status=404)
