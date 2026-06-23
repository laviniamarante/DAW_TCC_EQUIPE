'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { MdOutlineMailOutline, MdLockOutline } from "react-icons/md";
import { BsEye, BsEyeSlash } from "react-icons/bs";

export default function Home() {
  const [email, setEmail] = useState(""); 
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const router = useRouter();
   

   function handleEntrar(){
    console.log("clicou");
    window.location.assign("/pagInicial");
   }
  return (
    <div className={styles.pagina}>
      <div className={styles.container}>
        <div className={styles.logo}>📄</div>

        <h1 className={styles.titulo}>GerencIF</h1>
        <p className={styles.subtitulo}>
          Sistema de Gerenciamento de Contratos
        </p>

        <div className={styles.formGroup}>
          <label>E-mail:</label>
          <div className={styles.inputWrapper}>
            <MdOutlineMailOutline size={24} />

            <input type="email" placeholder="seu.email@ifpb.edu.br" />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Senha:</label>

          <div className={styles.inputWrapper}>
            <div className={styles.inputWrapper}>
              <MdLockOutline size={24} />
            </div>
            <input
              type={mostrarSenha ? "text" : "password"}
              placeholder="••••••••••"
            />
          </div>
        </div>

        <div className={styles.extras}>
          <label>
            <input type="checkbox" />
            Lembrar-me
          </label>
          <a href="#">Esqueci minha senha</a>
        </div>

        <button onClick={handleEntrar} className={styles.botaoEntrar}>
          Entrar
        </button>

        <p className={styles.rodape}>
          Não tem uma conta? <a href="#">Criar conta</a>
        </p>
      </div>
    </div>
  );
}
