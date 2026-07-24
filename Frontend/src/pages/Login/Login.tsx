import "./Login.css";

import Background from "../../assets/images/background.png";

import { Mail, Lock, Eye, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
    BarChart3,
    ShieldCheck,
    Target
} from "lucide-react";

export default function Login() {

const navigate = useNavigate();

    return (

        <main
            className="login-page"
            style={{
                "--login-background": `url(${Background})`
            } as React.CSSProperties}
        >

            <div className="login-container">

                <section className="login-left">

                    <div className="login-brand">

                        <div className="login-brand-logo">

                            <BarChart3 size={28} />

                        </div>

                        <div className="login-brand-info">

                            <h2>TRADER</h2>

                            <span>ANALYTICS</span>

                        </div>

                    </div>

                    <div className="login-hero">

                        <h1>

                            Dados precisos.

                            <span>

                                Decisões vencedoras.

                            </span>

                        </h1>

                        <p>

                            Analise seus trades, otimize estratégias
                            
                            e alcance consistência no mercado.

                        </p>

                    </div>

                    <div className="login-features">

                        <div className="feature-card">

                            <div className="feature-icon">

                                <BarChart3 size={50} />

                            </div>

                            <h4>

                                Análises Avançadas

                            </h4>

                            <p>

                                Métricas que realmente
                              
                                importam para você

                            </p>

                        </div>

                        <div className="feature-card">

                            <div className="feature-icon">

                                <ShieldCheck size={50} />

                            </div>

                            <h4>

                                Gestão de Risco

                            </h4>

                            <p>

                                Proteja seu capital e
                           
                                opere com confiança

                            </p>

                        </div>

                        <div className="feature-card">

                            <div className="feature-icon">

                                <Target size={50} />

                            </div>

                            <h4>

                                Performance Real

                            </h4>

                            <p>

                                Acompanhe seus
                              
                                resultados em tempo real

                            </p>

                        </div>

                    </div>

                </section>

                <section className="login-right">

                    <div className="login-card">

                        <div className="login-card-header">

                            <h2>

                                Bem-vindo de volta

                            </h2>

                            <span>

                                Faça login para acessar sua plataforma.

                            </span>

                        </div>

                        <div className="login-form">

                            <div className="login-input-group">

                                <label>

                                    E-mail

                                </label>

                                <div className="login-input">

                                    <Mail size={20} />

                                    <input
                                        type="email"
                                        placeholder="Digite seu e-mail"
                                    />

                                </div>

                            </div>

                            <div className="login-input-group">

                                <label>

                                    Senha

                                </label>

                                <div className="login-input">

                                    <Lock size={20} />

                                    <input
                                        type="password"
                                        placeholder="Digite sua senha"
                                    />

                                    <Eye
                                        size={20}
                                        className="password-eye"
                                    />

                                </div>

                            </div>

                            <button
                                className="login-forgot-password"
                                type="button"
                            >

                                Esqueceu sua senha?

                            </button>

                            <button

                                className="login-button"

                                onClick={() => navigate("/dashboard")}

                            >

                                Entrar

                                <ArrowRight size={18} />

                            </button>

                        </div>

                        <div className="login-divider">

                            <span>

                                Ainda não possui uma conta?

                            </span>

                        </div>

                        <button

                            className="login-register-button"

                            type="button"

                        >

                            Criar Conta

                        </button>

                    </div>

                </section>

            </div>

        </main>

    );

}