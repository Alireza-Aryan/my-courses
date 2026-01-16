const CourseStatus = ["All", "Active", "Completed", "Uncompleted"];

function Header() {
  return (
    <div>
      <h1>My Courses (3)</h1>
      <div className="course-status">
        {CourseStatus.map((status) => (
          <div key={status} className="active">
            {status}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Header;
