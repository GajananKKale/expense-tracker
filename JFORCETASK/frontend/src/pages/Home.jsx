import React from 'react'

import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from './Login'
import Nav from '../component/Nav'
import Registration from './Registration'
import ProtectedRoute from '../component/ProtectedRoute'
import ExpenseTrackerHome from './ExpenseTrackerHome'
import ExpenseList from './ExpenseList'
import AddExpense from './AddExpense'
import UpdateExpense from './UpdateExpense'


function Home() {
    const router = createBrowserRouter([
        {
            path: "/", element: <> <Nav /> <Login /> </>
        },
        {
            path: "/register", element: <> <Nav /> <Registration /> </>
        },
        {
            path: "/home", element: <> <Nav /> <ProtectedRoute> < ExpenseTrackerHome /> </ProtectedRoute> </>
        },
        {
            path: "/expense-list", element: <> <Nav /> <ProtectedRoute> <ExpenseList /> </ProtectedRoute> </>
        },
        {
            path: "/add-expense", element: <> <Nav /> <ProtectedRoute> <AddExpense /> </ProtectedRoute> </>
        },
        {
            path: "/update-expense/:id", element: <> <Nav /> <ProtectedRoute> <UpdateExpense /> </ProtectedRoute> </>
        }
    ])

    return (
        <>
            <RouterProvider router={router}>

            </RouterProvider>
        </>
    )
}

export default Home