import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const todoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3500/todos' }),
  tagTypes : ["Todo"],
  endpoints: (build) => ({
    gettodos: build.query({
      query:() => `/alltodos`,
      providesTags:["Todo"]
    }),
    gettodobyId:build.query({
        query:(id) => `todobyID/${id}`,
        providesTags:["Todo"]
    }),
    addnewtodos: build.mutation({
      query:(newtodo) => ({
        url:'/addnewtodo',
        method:'POST',
        body:newtodo, 
      }),
      invalidatesTags : ["Todo"]
    }),
    deletetodobyId:build.mutation({
      query:(id) => ({
        url:`/deletetodobyId/${id}`,
        method:'DELETE'
                    }),
        invalidatesTags : ["Todo"]
    }),
    edittodobyId:build.mutation({
      query:({id, ...todo}) => ({
        url:`/updatetodobyId/${id}`,
        method:'PUT',
        body:todo
     }),
        invalidatesTags : ["Todo"]
    })
    })
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGettodosQuery,useAddnewtodosMutation,useDeletetodobyIdMutation,useEdittodobyIdMutation,useGettodobyIdQuery } = todoApi