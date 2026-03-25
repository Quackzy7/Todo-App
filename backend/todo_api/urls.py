from django.contrib import admin
from django.urls import path
from .views import *
urlpatterns = [
    path('todos/',todo_list,name="todo-list"),
    path('todo/<int:id>/',todo_detail,name="todo-detail"),
    path('todo/add/',create_todo,name="create-todo"),
    path('todo/update/<int:id>/',update_todo,name="update-todo"),
    path('todo/delete/<int:id>/',delete_todo,name="delete-todo"),
    
]
