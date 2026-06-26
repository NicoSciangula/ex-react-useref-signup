import { useMemo, useRef, useState } from "react";

function App() {
  const [formInput, setFormInput] = useState({
    userName: "",
    password: "",
    description: "",
  });

  const textNameRef = useRef();
  const specRef = useRef();
  const yearsRef = useRef();

  const letters = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInput((curr) => ({
      ...curr,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { userName, password, description } = formInput;
    const isFormValid = [userName, password, description].every((val) => String(val).trim() !== "");
    if (
      !isFormValid ||
      yearsRef.current.value <= 0 ||
      !isUsernameValid ||
      !isPasswordValid ||
      !isDescriptionValid ||
      !textNameRef.current.value.trim() ||
      !specRef.current.value ||
      !yearsRef.current.value
    ) {
      alert("campi non validi");
    } else {
      console.log(
        `Io sono ${textNameRef.current.value}, il mio soprannome è ${userName}, la mia password è ${password}
        e sono specializzato nel ${specRef.current.value} e ho ${yearsRef.current.value} anno/i 
        di esperienza. La mia descrizione 
        è la seguente: ${description}`,
      );
    }
  };

  const isUsernameValid = useMemo(() => {
    return (
      formInput.userName.split("").every((char) => {
        return letters.includes(char) || numbers.includes(char);
      }) && formInput.userName.length >= 6
    );
  }, [formInput.userName]);

  const isPasswordValid = useMemo(() => {
    return (
      formInput.password.length >= 8 &&
      formInput.password.split("").some((pass) => letters.includes(pass)) &&
      formInput.password.split("").some((pass) => numbers.includes(pass)) &&
      formInput.password.split("").some((pass) => symbols.includes(pass))
    );
  }, [formInput.password]);

  const isDescriptionValid = useMemo(() => {
    return formInput.description.trim().length > 100 && formInput.description.trim().length <= 1000;
  }, [formInput.description]);

  return (
    <>
      <header className="main-header">
        <section className="text-center main-header__title">
          <h1>Form di iscrizione</h1>
        </section>
      </header>
      <main className="container pt-4">
        <section className="main-container">
          <form onSubmit={handleSubmit}>
            <h1>Form</h1>
            <div className="main-container__input mb-3">
              <input type="text" placeholder="Nome completo..." ref={textNameRef} />
              <div>
                <input
                  type="text"
                  placeholder="Username..."
                  name="userName"
                  value={formInput.userName}
                  onChange={(e) => handleChange(e)}
                />
                {formInput.userName.trim() && (
                  <div>
                    <span style={{ color: isUsernameValid ? "green" : "red" }}>
                      {isUsernameValid
                        ? "Username valid"
                        : "Deve contenere almeno 6 caratteri alfanumerici"}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password..."
                  name="password"
                  value={formInput.password}
                  onChange={(e) => handleChange(e)}
                />
                {formInput.password.trim() && (
                  <div>
                    <span style={{ color: isPasswordValid ? "green" : "red" }}>
                      {isPasswordValid
                        ? "Password valida"
                        : "Deve contenere almeno 8 caratteri, 1 lettera, 1 numero e un simbolo"}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="pb-2">
              <select className="form-select" ref={specRef}>
                <option value="">Specializzazione</option>
                <option value="front-end">Front-End</option>
                <option value="back-end">Back-End</option>
                <option value="full-stack">Full-Stack</option>
              </select>
            </div>
            <div className="main-container__input">
              <input type="number" placeholder="Anni di esperienza..." ref={yearsRef} />
              <div>
                <textarea
                  className="form-control"
                  name="description"
                  id=""
                  placeholder="Breve descrizione..."
                  value={formInput.description}
                  onChange={(e) => handleChange(e)}
                />
                {formInput.description.trim() && (
                  <div>
                    <span style={{ color: isDescriptionValid ? "green" : "red" }}>
                      {isDescriptionValid
                        ? "Descrizione valida"
                        : `Deve contenere tra i 100 e 1000 caratteri (${formInput.description.trim().length})`}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button className="btn btn-light mt-3" type="submit">
              Submit
            </button>
          </form>
        </section>
      </main>
    </>
  );
}

export default App;
