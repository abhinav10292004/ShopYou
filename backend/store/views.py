from rest_framework.response import Response
from rest_framework.generics import ListAPIView
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework import status

from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token

from .models import Category, CustomerProfile
from .serializers import CategorySerializer, UserSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer=UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message":"Register successfully"},
            status=status.HTTP_201_CREATED
        )
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username=request.data.get('username')
    password=request.data.get('password')
    user=authenticate(
        request,
        username=username,
        password=password
    )
    if user is not None:
        token,created=Token.objects.get_or_create(user=user)
        profile,created=CustomerProfile.objects.get_or_create(user=user);
        return Response({
            "message":"Login Successfully",
            "token":token.key,
            "user":{
                "id":user.id,
                "username":user.username,
                "email":user.email,
                'role':profile.role
            }
        },status=status.HTTP_200_OK)
    return Response({
                "message":"Invalid Username or Password",
            },status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    request.user.auth_token.delete()

    print("logout reached")
    return Response(
        {"message":"Logout successfully"},
        status=status.HTTP_200_OK
    )






@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_category(request):
    category=Category.objects.all()
    serializer=CategorySerializer(category,many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_category(request):
    serializer = CategorySerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)