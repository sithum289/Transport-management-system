import { useEffect } from "react";
import { useState} from "react";
import { useNavigate } from "react-router-dom";
const UpdatePanadura2Bookigns = () => {

    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();
  
    useEffect(() => {
      const getBookings = async () => {
        try {
          const response1 = await fetch("http://localhost:8080/api/panadura2");
          const data1 = await response1.json();
  
          setBookings(data1);
        } catch (error) {
          console.log("error", error.message);
        }
      };
  
      getBookings();
    }, []);

    const handleUpdate = (BookingID) => {
        navigate(`/UpdatePanadura2/${BookingID}`);
    }
  
  
    return (
      <>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>ID number</th>
              <th>Telephone</th>
              <th>Email</th>
              <th>Quantity of seats</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.name}</td>
                <td>{booking.id_num}</td>
                <td>{booking.phone}</td>
                <td>{booking.email}</td>
                <td>{booking.qua_of_seats}</td>
                <td><button type="button" class="btn btn-secondary" onClick={() => handleUpdate(booking.id)}>Update</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  };

export default UpdatePanadura2Bookigns;