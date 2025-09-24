import React,{useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import "./contact.css"

const Contact = () => {
  const [inputvalue,setInputvalue] = useState({
    fname:"",
    lname:"",
    email:"",
    mobile:"",
    message:""
  });
 
  // function to handle input changes
  const getValue = (e) => {
    const {name,value} = e.target;
    setInputvalue(()=>{
      return{
        ...inputvalue,
        [name]:value
      }
    })
  };

  return (
    <>
      <div className="container mb-3 contact">
        <h2 className='text-center'>Contact Us</h2>
        <div className="container mt-2">
          <Form className='row mt-2'>
            
            <Form.Group className="mb-3 col-lg-6" controlId="formBasicFname">
              <Form.Label>Fname</Form.Label>
              <Form.Control type="text" name='fname' onChange={getValue} />
            </Form.Group>

            <Form.Group className="mb-3 col-lg-6" controlId="formBasicLname">
              <Form.Label>Lname</Form.Label>
              <Form.Control type="text" name='lname' onChange={getValue} />
            </Form.Group>

            <Form.Group className="mb-3 col-lg-6" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name='email' onChange={getValue} />
            </Form.Group>

            <Form.Group className="mb-3 col-lg-6" controlId="formBasicMobile">
              <Form.Label>Mobile</Form.Label>
              <Form.Control type="text" name='mobile' onChange={getValue} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={4} name="message" onChange={getValue} />
            </Form.Group>

            <div className='d-flex justify-content-center'>
              <Button variant="primary" className='col-lg-6' type="submit">
                Submit
              </Button>
            </div>

          </Form>
        </div>
      </div>
    </>
  )
}

export default Contact;


