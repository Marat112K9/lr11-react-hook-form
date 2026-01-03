import { useForm } from "react-hook-form";
import "./index.css";

function App() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
  });

  const onSubmit = (data) => {
    console.log(JSON.stringify(data));
    reset({
      login: "",
      firstName: "Пам’ятай",
      lastName: "Про курсову роботу",
    });
  };

  return (
    <div className="App">
      <h1>React Hook Form for IPZ</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label>
          Login:
          <input
            {...register("login", {
              required: "Login обов'язковий",
              pattern: {
                value: /^[A-Za-z0-9]+$/,
                message: "Тільки латиниця та цифри",
              },
            })}
          />
        </label>
        <div style={{ height: 40 }}>
          {errors.login && <p>{errors.login.message}</p>}
        </div>

        <label>
          FirstName:
          <input
            {...register("firstName", {
              required: "Поле обов'язкове",
              minLength: { value: 5, message: "Мінімум 5 символів" },
            })}
          />
        </label>
        <div style={{ height: 40 }}>
          {errors.firstName && <p>{errors.firstName.message}</p>}
        </div>

        <label>
          LastName:
          <input
            {...register("lastName", {
              required: "Поле обов'язкове",
              minLength: { value: 5, message: "Мінімум 5 символів" },
              maxLength: { value: 25, message: "Максимум 25 символів" },
            })}
          />
        </label>
        <div style={{ height: 40 }}>
          {errors.lastName && <p>{errors.lastName.message}</p>}
        </div>

        <input type="submit" value="ВІДПРАВИТИ" />
      </form>
    </div>
  );
}

export default App;
