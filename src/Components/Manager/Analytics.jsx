import "./css/Analytics.css"
import api from "../../api/axios";
import { useState, useEffect } from "react";
function Analytics() {
    const [pending, setPending] = useState(0)
    const [inProgress, setInProgress] = useState(0)
    const [completed, setCompleted] = useState(0)
    const [overdue, setOverdue] = useState(0)
    const [loading, setLoading] = useState(true)
    const loggedInUser = JSON.parse(localStorage.getItem("user"))
    useEffect(()=>{
        const fetchStats = async() =>{
            try{
            const res = await api.get(`/manager/${loggedInUser.id}/stats`)
            setPending(res.data.pending_tasks)
            setInProgress(res.data.in_progress_tasks)
            setCompleted(res.data.completed_tasks)
            setOverdue(res.data.overdue_tasks)
            } catch(err){
                alert("Failed to load stats")
            } finally{
                setLoading(false)
            }
        }
        fetchStats();
    }, [loggedInUser?.id])

    if(loading){
        return <p>Loading stats...</p>
    }

    return(            
        <div className="analytics">
            <h2 className="analytics-header">Analytics</h2>
            <div className="analytics-container">
                <div className="analytic-card">
                    <p>Pending</p>
                    <p>{pending}</p>
                </div>
                <div className="analytic-card">
                    <p>In Progress</p>
                    <p>{inProgress}</p>
                </div>
                <div className="analytic-card">
                    <p>Completed</p>
                    <p>{completed}</p>
                </div>
                <div className="analytic-card">
                    <p>Overdue</p>
                    <p>{overdue}</p>
                </div>
            </div>

        </div>
    )
}

export default Analytics;