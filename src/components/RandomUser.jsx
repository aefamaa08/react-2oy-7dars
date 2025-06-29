import React, { useEffect, useState } from "react";
import axios from "axios";

const RandomUser = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const randomUser = () => {
    setLoading(true);
    axios
      .get("https://randomuser.me/api/")
      .then((res) => {
        const userData = res.data.results[0];
        setUser(userData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Xatolik yuz berdi");
        setLoading(false);
      });
  };

  useEffect(() => {
    randomUser();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center text-white">
          <span className="loading loading-spinner loading-lg w-[80px]"></span>
          <p className="text-lg mt-4">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="text-white text-center mt-4">Xatolik: {error}</p>;
  }

  if (!user) return null;

  return (
    <div className="w-[669px] h-[537px] bg-white rounded-[50px] text-white px-6 py-4">
      <h2 className="text-3xl text-center font-bold text-black mt-8">Random User Generator</h2>
      <img
        src={user.picture.large}
        alt="User"
        className="rounded-full my-2 mx-auto mt-10 border-7 border-blue-500"
      />
      <p className="text-black font-bold text-2xl text-center mt-7">
        {user.name.first} {user.name.last}
      </p>
      <p className="text-black font-light text-xl text-center mt-3">{user.email}</p>
      <p className="text-black font-normal text-xl text-center">{user.location.country}</p>
      <div className="flex justify-center mt-6">
        <button
          onClick={randomUser}
          className="w-[190px] h-[62px] bg-[#533FF0] rounded-[20px] text-white"
        >
          Next User
        </button>
      </div>
    </div>
  );
};

export default RandomUser;
