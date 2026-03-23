from django.shortcuts import render,get_object_or_404
from .models import Todo
from .serializers import TodoSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
# Create your views here.
@api_view(["GET"])
def todo_list(request):
    todos=Todo.objects.all()
    serializer=TodoSerializer(todos,many=True)
    return Response(serializer.data,status=status.HTTP_200_OK)

@api_view(["GET"])
def todo_detail(request,id):
    todo=get_object_or_404(Todo,id=id)
    serializer=TodoSerializer(todo)
    return Response(serializer.data,status=status.HTTP_200_OK)

@api_view(["POST"])
def create_todo(request):
    serializer=TodoSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data,status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
def delete_todo(request,id):
    todo=get_object_or_404(Todo,id=id)
    todo.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['PUT', 'PATCH'])
def update_todo(request, id):
    todo = get_object_or_404(Todo, id=id)
    serializer = TodoSerializer(todo, data=request.data, partial=request.method == 'PATCH')
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
