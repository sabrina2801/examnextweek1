import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const GetUser = createApi({
  reducerPath: "GetUser",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://37.27.29.18:8001/",
  }),
  tagTypes: ["to-dos"],

  endpoints: (build) => ({
  
    getUser: build.query({
      query: () => "api/to-dos",
      providesTags: ["to-dos"],
    }),

 
    deleteUser: build.mutation({
      query: (id) => ({
        url: `api/to-dos?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["to-dos"],
    }),

    getUserById: build.query({
      query: (id) => `api/to-dos/${id}`,
      providesTags: (result, error, id) => [{ type: "to-dos", id }],
    }),


    deleteImage: build.mutation({
      query: (id) => ({
        url: `api/to-dos/images/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["to-dos"],
    }),

    checkUser: build.mutation({
      query: (id) => ({
        url: `completed?id=${id}`,
        method: "PUT",
        body: { id },
      }),
      invalidatesTags: ["to-dos"],
    }),

    addTodo: build.mutation({
      query: (newUser) => ({
        url: "api/to-dos",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["to-dos"],
    }),

    editUser: build.mutation({
      query: (editedUser) => ({
        url: "api/to-dos",
        method: "PUT",
        body: editedUser,
      }),
      invalidatesTags: ["to-dos"],
    }),
  }),
});

export const {
  useGetUserQuery,
  useDeleteUserMutation,
  useGetUserByIdQuery,
  useDeleteImageMutation,
  useCheckUserMutation,
  useAddTodoMutation,
  useEditUserMutation,
} = GetUser;
