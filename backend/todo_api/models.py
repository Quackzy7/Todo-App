from django.db import models
from django.utils import timezone

# Create your models here.
class Todo(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        COMPLETED = "completed", "Completed"
    title=models.CharField(max_length=50)
    description=models.TextField(max_length=200)
    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.PENDING
    )
    completion_date=models.DateTimeField(null=True,blank=True)
    expected_completion_date=models.DateTimeField()

    def save(self,*args,**kwargs):
        if self.status==self.Status.COMPLETED and self.completion_date is None:
            self.completion_date=timezone.now()
        super().save(*args,**kwargs)

    