'use client'
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import { IoDocumentTextOutline } from "react-icons/io5";


export default function PaginaInicial() {
  const router = useRouter();
    return (
      <div className={styles.pagInicial}>

        <header className={styles.appBar}>
          <IoDocumentTextOutline />
          <div className={styles.nameBar}>
            <h1>GerencIF</h1>
            <h4>Gestão de contratos</h4>
          </div>
        </header>

        <main className={styles.main}>
          <div className={styles.saudacao}>
            <h1 className={styles.h1}>Olá Administrador!</h1>
          </div>
          <div className={styles.containers}>
            <div className={styles.card1}>
              <h4>Contratos Ativos</h4>
              <h2>1</h2>
              <p>Total de contratos vigentes</p>
            </div>
            <div className={styles.card2}>
              <h4>Próximo ao vencimento</h4>
              <h1>2</h1>
            </div>
            <div className={styles.card3}>
              <h4>Pagamentos pendentes</h4>
              <h1>3</h1>
              <p>Pagamentos aguardando processamento</p>
            </div>
            <div className={styles.card4}>
              <h4>Valor total</h4>
              <h1>4</h1>
              <p>Soma de todos os contratos</p>
            </div>

          </div>
        </main>
      </div>
    );
}

