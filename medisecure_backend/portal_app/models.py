from django.db import models

# Create your models here.

from django.contrib.auth.models import User


class PatientProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    full_name = models.CharField(max_length=100)
    age = models.IntegerField()
    blood_group = models.CharField(max_length=10)
    condition = models.CharField(max_length=200)

    def __str__(self):
        return self.full_name
