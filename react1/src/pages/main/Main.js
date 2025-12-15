import "./Main.css";
import {Link} from "react-router-dom";
const Main = () =>{
    return<>
        <div class="container text-center">
            <div>
                <h3 class="text-secondary"><strong>Our transport roots</strong></h3>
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
                <td><Link  class="link" to="/Colombo1">Kandy - Colombo</Link></td>
                <td><Link  class="link"  to="/Colombo1">7.00 - 9.00 AM</Link></td>
                <td><Link  class="link"  to="/Colombo1">11.30 AM</Link></td>
                </tr>
               

                <tr>
                <td><Link  class="link " to="/Colombo2">Kandy - Colombo</Link></td>
                <td><Link  class="link" to="/Colombo2">7.00 - 9.00 PM</Link></td>
                <td><Link  class="link" to="/Colombo2">11.30 PM</Link></td>
                </tr>

                <tr>
                <td><Link  class="link" to="/Panadura1">Kandy - Panadura</Link></td>
                <td><Link  class="link" to="/Panadura1">7.00 - 9.00 AM</Link></td>
                <td><Link  class="link" to="/Panadura1">11.30 AM</Link></td>
                </tr>

                <tr>
                <td><Link  class="link" to="/Panadura2">Kandy - Panadura</Link></td>
                <td><Link  class="link" to="/Panadura2">7.00 - 9.00 PM</Link></td>
                <td><Link  class="link" to="/Panadura2">11.30 PM</Link></td>
                </tr>
  </tbody>
</table>
</div>
    </>
}

export default Main;