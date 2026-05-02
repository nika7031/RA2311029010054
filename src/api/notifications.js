import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwczg3NTlAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNTQ0NywiaWF0IjoxNzc3NzA0NTQ3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiY2FjZWJhZmItMGJkMi00ZmUzLTgwYzYtNTY1Mjg5NWJiYWRkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicGFybmlrYSBzaGFybWEiLCJzdWIiOiJmYWIwNDI1Ny0zYzBhLTQ3NTMtYWJmYy03ZDQwMDU5MTFjZTMifSwiZW1haWwiOiJwczg3NTlAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJwYXJuaWthIHNoYXJtYSIsInJvbGxObyI6InJhMjMxMTAyOTAxMDA1NCIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6ImZhYjA0MjU3LTNjMGEtNDc1My1hYmZjLTdkNDAwNTkxMWNlMyIsImNsaWVudFNlY3JldCI6InZDQ0VESFprZUhEU0FEWmIifQ.RxhZLsw289AjGKLpuFnooygXTyiezXe0R_cQBEcTYVs";

export const fetchNotifications = async () => {

  try {

    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",

      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      }
    );

    return response.data.notifications;

  } catch (error) {

    console.log(error);

    return [];
  }
};