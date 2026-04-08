import { useEffect, useState } from "react";
import React from "react";
import { Container, Table, Card, Row, Col, Button, Modal, Form } from "react-bootstrap";
import NavbarComponent from "../components/NavbarComponent";
import api from "../utils/api";
import Swal from "sweetalert2";

const DashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    role_id: "",
  });

  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // ========================
  // MODAL
  // ========================
  const handleClose = () => {
    setShow(false);
    setIsEdit(false);
    setFormData({ name: "", role_id: "" });
    setErrors({});
  };

  const handleShow = () => setShow(true);

  // ========================
  // FETCH USERS
  // ========================
  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");

      console.log("API:", res.data);

      const data = res.data?.data;

      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.log(error);
      Swal.fire("Error", "Failed To Fetch users", "error");
    }
  };

  // ========================
  // SUBMIT
  // ========================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      const payload = {
        name: formData.name,
        role_id: Number(formData.role_id),
      };

      if (isEdit) {
        await api.put(`/users/${currentId}`, payload);
        Swal.fire("Success!", "User updated", "success");
      } else {
        await api.post("/users", payload);
        Swal.fire("Success!", "User created", "success");
      }

      handleClose();
      fetchUsers();
    } catch (error) {
      console.log(error.response?.data);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        Swal.fire("Error", "Failed process data", "error");
      }
    }
  };

  // ========================
  // EDIT
  // ========================
  const handleEdit = (user) => {
    setIsEdit(true);
    setCurrentId(user.id);

    setFormData({
      name: user.name,
      role_id: user.role_id,
    });

    handleShow();
  };

  // ========================
  // DELETE
  // ========================
  const handleDelete = (id) => {
    Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      showCancelButton: true,
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await api.delete(`/users/${id}`);
        Swal.fire("Deleted!", "", "success");
        fetchUsers();
      }
    });
  };

  // ========================
  // INIT
  // ========================
  useEffect(() => {
    const userLogin = JSON.parse(localStorage.getItem("user"));

    if (userLogin) {
      setCurrentUser(userLogin);
    }

    fetchUsers();
  }, []);

  // ========================
  // FILTER (ADMIN vs USER)
  // ========================
  const displayedUsers = currentUser?.role_id === 1 ? users : users.filter((u) => u.id === currentUser?.id);

  return (
    <>
      <NavbarComponent />

      <Container>
        <Row>
          <Col md={12}>
            <Card className="shadow-sm border-0 mt-3">
              <Card.Body>
                {/* HEADER */}
                <div className="d-flex justify-content-between mb-3">
                  <h3>Data User</h3>

                  {currentUser?.role_id === 1 && (
                    <button className="btn btn-primary" onClick={handleShow}>
                      Create User
                    </button>
                  )}
                </div>

                {/* TABLE */}
                <Table striped bordered hover>
                  <thead>
                    <tr className="text-center">
                      <th>No</th>
                      <th>Nama</th>
                      <th>Role</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>

                  <tbody>
                    {displayedUsers.length > 0 ? (
                      displayedUsers.map((user, index) => (
                        <tr key={user.id} className="text-center">
                          <td>{index + 1}</td>
                          <td>{user.name}</td>
                          <td>{user.role_id === 1 ? "Admin" : "User"}</td>
                          <td>
                            {currentUser?.role_id === 1 ? (
                              <>
                                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(user)}>
                                  Edit
                                </button>

                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user.id)}>
                                  Delete
                                </button>
                              </>
                            ) : (
                              <span className="text-muted">No Access</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center">
                          Data Empty
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>

                {/* MODAL */}
                <Modal show={show} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <Modal.Title>{isEdit ? "Edit User" : "Create User"}</Modal.Title>
                  </Modal.Header>

                  <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                      {/* NAME */}
                      <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              name: e.target.value,
                            })
                          }
                          isInvalid={!!errors?.name}
                        />
                        <Form.Control.Feedback type="invalid">{errors?.name?.[0]}</Form.Control.Feedback>
                      </Form.Group>

                      {/* ROLE */}
                      <Form.Group className="mb-3">
                        <Form.Label>Role</Form.Label>
                        <Form.Select
                          value={formData.role_id}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              role_id: Number(e.target.value),
                            })
                          }
                          isInvalid={!!errors?.role_id}
                        >
                          <option value="">Pilih Role</option>
                          <option value={1}>Admin</option>
                          <option value={2}>User</option>
                        </Form.Select>

                        <Form.Control.Feedback type="invalid">{errors?.role_id?.[0]}</Form.Control.Feedback>
                      </Form.Group>
                    </Modal.Body>

                    <Modal.Footer>
                      <Button variant="secondary" onClick={handleClose}>
                        Close
                      </Button>
                      <Button type="submit" variant="primary">
                        Save
                      </Button>
                    </Modal.Footer>
                  </Form>
                </Modal>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default DashboardPage;
