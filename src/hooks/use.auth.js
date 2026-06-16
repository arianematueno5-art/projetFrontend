import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as api from "@api/service";

export const useAuth = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.signIn(form);

      dispatch({
        type: "AUTH",
        data,
      });

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const signup = async (e) => {
    e.preventDefault();

    try {
      const { data } = await api.signUp(form);

      dispatch({
        type: "AUTH",
        data,
      });

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return {
    form,
    handleChange,
    handleSubmit,
    signup,
  };
};