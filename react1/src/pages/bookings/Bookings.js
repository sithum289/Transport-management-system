import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Bookings.css";

const Bookings = () => {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const getBookings = async () => {
      try {
        const response1 = await fetch("http://localhost:8080/api/colombo1");
        const data1 = await response1.json();

        const response2 = await fetch("http://localhost:8080/api/colombo2");
        const data2 = await response2.json();

        const response3 = await fetch("http://localhost:8080/api/panadura1");
        const data3 = await response3.json();

        const response4 = await fetch("http://localhost:8080/api/panadura2");
        const data4 = await response4.json();

        console.log("All bookings:", [...data1, ...data2, ...data3, ...data4]);

        setBookings([...data1, ...data2, ...data3, ...data4]);
      } catch (error) {
        console.log("error", error.message);
      }
    };

    getBookings();
  }, []);

  const handleDelete = async (bookingID)=>{
    try{
      const response1 = await fetch (`http://localhost:8080/api/colombo1/${bookingID}`,{
        method: "DELETE",
      });

      const response2 = await fetch (`http://localhost:8080/api/colombo2/${bookingID}`,{
        method: "DELETE",
      });

      const response3 = await fetch (`http://localhost:8080/api/panadura1/${bookingID}`,{
        method: "DELETE",
      });

      const response4 = await fetch (`http://localhost:8080/api/panadura2/${bookingID}`,{
        method: "DELETE",
      });

      if(response1.ok){
        setBookings((prevBookings) =>
          prevBookings.filter((booking) => booking.id !== bookingID )
        )
      }
      else if(response2.ok) {
        setBookings((prevBookings) =>
        prevBookings.filter((booking) => booking.id !== bookingID)
        )
      }
      else if(response3.ok){
        setBookings((prevBookings) =>
        prevBookings.filter((booking) => booking.id !== bookingID)
      )
      }
      else if(response4.ok){
          setBookings((prevBookings) =>
          prevBookings.filter((booking) => booking.id !== bookingID)
          )
      }
      
    }catch(error){
      console.log("error",error.message);
    }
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
              <td><Link class="link" to="/Update">Update</Link></td>
              <td><button type="button" class="btn btn-danger" onClick={() => handleDelete(booking.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Bookings;
