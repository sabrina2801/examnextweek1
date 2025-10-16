"use client";

import { useAddTodoMutation, useCheckUserMutation, useDeleteUserMutation, useEditUserMutation, useGetUserQuery } from "../utils/TodoSlice";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Checkbox from "@mui/material/Checkbox";
import Link from "next/link";
import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

export default function TodoList() {
  const { data } = useGetUserQuery("");
  const [deleteUser] = useDeleteUserMutation();
  const [checkUser] = useCheckUserMutation();
  const [addTodo] = useAddTodoMutation();
  const [editUser] = useEditUserMutation();

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleEditOpen = (user: any) => {
    setCurrentUser(user);
    setName(user.name);
    setDescription(user.description);
    setEditOpen(true);
  };
  const handleEditClose = () => setEditOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    if (image) formData.append("Images", image);
    await addTodo(formData);
    handleClose();
    setName("");
    setDescription("");
    setImage(null);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("Id", currentUser.id);
    formData.append("Name", name);
    formData.append("Description", description);
    if (image) formData.append("Images", image);
    await editUser(formData);
    handleEditClose();
  };

  return (
    <>
      <h1 className="text-center text-4xl mt-[15px]">
        <em>
          <b>To Do User</b>
        </em>
      </h1>
      <input className="border" placeholder="serch" type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="text-center mt-[20px]">
        <Button variant="outlined" onClick={handleOpen}>
          + Add User
        </Button>
      </div>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Добавить задачу</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="Имя" fullWidth variant="standard" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField margin="dense" label="Описание" fullWidth variant="standard" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} style={{ marginTop: "20px" }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Отмена</Button>
          <Button onClick={handleSubmit}>Добавить</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={editOpen} onClose={handleEditClose}>
        <DialogTitle>Редактировать задачу</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="Имя" fullWidth variant="standard" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField margin="dense" label="Описание" fullWidth variant="standard" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} style={{ marginTop: "20px" }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Отмена</Button>
          <Button onClick={handleEditSubmit}>Сохранить</Button>
        </DialogActions>
      </Dialog>

      <div className="flex justify-around flex-wrap mt-[20px] gap-[40px]">
        {data?.data
          ?.filter((el: any) => el.name.toLowerCase().includes(search.toLowerCase()))
          .map((e: any) => (
            <div className="w-[400px] h-[420px] bg-gray-900 rounded-2xl shadow shadow-gray-700" key={e.id}>
              <div className="ml-[30px] mt-[10px]">
                {e.images?.slice(0, 1).map((img: any) => (
                  <img
                    key={img.id}
                    src={`http://37.27.29.18:8001/images/${img.imageName}`}
                    className="w-[340px] rounded-2xl h-[220px]"
                    alt="..."
                  />
                ))}
              </div>
              <div className="ml-[12px] mt-[15px] text-center">
                <h1 className="text-gray-300">
                  <b className="text-white">Name: </b>
                  <em>{e.name}</em>
                </h1>
                <h1 className="text-gray-300">
                  <b className="text-white">Description: </b>
                  <em>{e.description}</em>
                </h1>
                <h1 className="mt-[10px]">{e.isCompleted ? "Active" : "Inactive"}</h1>
              </div>
              <div className="flex justify-around items-center mt-[40px]">
                <DeleteOutlineOutlinedIcon onClick={() => deleteUser(e.id)} sx={{ color: "red", cursor: "pointer" }} />
                <EditOutlinedIcon onClick={() => handleEditOpen(e)} sx={{ color: "blue", cursor: "pointer" }} />
                <Link href={`/byid/${e.id}`}>
                  <InfoOutlinedIcon sx={{ color: "gray", cursor: "pointer" }} />
                </Link>
                <Checkbox checked={e.isCompleted} onChange={() => checkUser(e.id)} sx={{ color: "gray" }} />
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
