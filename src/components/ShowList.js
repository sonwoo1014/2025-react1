import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ShowList() {
  const navigate = useNavigate();

  const API_URL = "https://6915405584e8bd126af93985.mockapi.io/students";

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  // 삭제
  const deleteStudent = async (id) => {
    if (!window.confirm("삭제 하시겠습니까?")) return;

    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (res.ok) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-3">학생 정보 관리</h2>

      <button className="btn btn-primary mb-3"
        onClick={() => navigate("/create")}
      >
        학생 추가
      </button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>이름</th>
            <th>전공</th>
            <th>점수</th>
            <th>학년</th>
            <th>수정</th>
            <th>삭제</th>
          </tr>
        </thead>

        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.id}</td>

              {/* detail 이동 */}
              <td
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/detail/${stu.id}`)}
              >
                {stu.name}
              </td>

              <td>{stu.major}</td>
              <td>{stu.score}</td>
              <td>{stu.year}</td>

              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate(`/update/${stu.id}`)}
                >
                  수정
                </button>
              </td>

              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => deleteStudent(stu.id)}
                >
                  삭제
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}