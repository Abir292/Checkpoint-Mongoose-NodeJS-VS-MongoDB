import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import Form from 'react-bootstrap/Form';
import { addproduct } from '../redux/productslice';
import { useDispatch } from 'react-redux';


function Addproduct({ping,setping}) {
const dispatch=useDispatch();
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [nweproduct, setnweproduct] = useState({
    
      name:"",
    price:0,
    qte:0,
    img:"",
   
  })
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Add product
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
                {/* name */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="Enter name product" onChange={(e)=>setnweproduct({...nweproduct, name:e.target.value})}/>
              
      </Form.Group>

      {/* price */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Price</Form.Label>
        <Form.Control type="text" placeholder="Enter price product" onChange={(e)=>setnweproduct({...nweproduct, price:e.target.value})}/>
              
      </Form.Group>
        {/* qte */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Qte</Form.Label>
        <Form.Control type="text" placeholder="Enter qte product" onChange={(e)=>setnweproduct({...nweproduct, qte:e.target.value})}/>
              
      </Form.Group>
           {/* img */}
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Img</Form.Label>
        <Form.Control type="text" placeholder="Enter img product" onChange={(e)=>setnweproduct({...nweproduct, img:e.target.value})}/>
              
      </Form.Group>
       </Form>
      </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>

          <Button variant="primary" 
           onClick={()=>{dispatch(addproduct(nweproduct));
            setping(!ping);
            handleClose();
           }}>
            Add
          </Button>


        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Addproduct