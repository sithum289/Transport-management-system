import "./Update.css";
import { Link } from "react-router-dom";
const Update = () =>{
    return(
        <>
                   <div class="container text-center">
            <div>
                <h3 class="text-center">Select your booked root and update</h3>
            </div>
        <table class="table">
            <thead>
                <tr>
                <th scope="col">Root</th>
                <th scope="col">TO</th>
                <th scope="col">From</th>
                </tr>
            </thead>
            <tbody>

               
                <tr>
                <td><Link  class="link" to="/UpdateColombo1Bookings">Kandy - Colombo</Link></td>
                <td><Link  class="link"  to="/UpdateColombo1Bookings">7.00 - 9.00 AM</Link></td>
                <td><Link  class="link"  to="/UpdateColombo1Bookings">11.30 AM</Link></td>
                </tr>
               

                <tr>
                <td><Link  class="link " to="/UpdateColombo2Bookings">Kandy - Colombo</Link></td>
                <td><Link  class="link" to="/UpdateColombo2Bookings">7.00 - 9.00 PM</Link></td>
                <td><Link  class="link" to="/UpdateColombo2Bookings">11.30 PM</Link></td>
                </tr>

                <tr>
                <td><Link  class="link " to="/UpdatePanadura1Bookings">Kandy - Panadura</Link></td>
                <td><Link class="link " to="/UpdatePanadura1Bookings">7.00 - 9.00 AM</Link></td>
                <td><Link class="link " to="/UpdatePanadura1Bookings">11.30 AM</Link></td>
                </tr>

                <tr>
                <td><Link class="link " to="/UpdatePanadura2Bookings">Kandy - Panadura</Link></td>
                <td><Link class="link " to="/UpdatePanadura2Bookings">7.00 - 9.00 PM</Link></td>
                <td><Link class="link " to="/UpdatePanadura2Bookings">11.30 PM</Link></td>
                </tr>
  </tbody>
</table>
</div>
        </>
    )
}

export default Update;