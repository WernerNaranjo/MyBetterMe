import React, { useState } from "react";
import Logo from "../assets/LogoM.png";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { FaUser, FaChevronDown } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { userData, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="dark:bg-gray-900 top-0 left-0 w-full navbar">
      <div className="relative">
        <div className="dark:bg-gray-900 bg-gray-50 px-6 py-6">
          <div className="container mx-auto flex items-center justify-between">
            <Link to="/" className="w-auto cursor-pointer">
              <img
                src={Logo}
                alt="MyBetterMe logo"
                style={{ width: "160px", height: "auto" }}
              />
            </Link>

            {!userData && (
              <ul className="hidden lg:flex w-8/12 items-center justify-center space-x-8">
                <li>
                  <Link
                    to="/"
                    className="dark:text-white text-base text-gray-800 focus:outline-none hover:underline"
                  >
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/aboutus"
                    className="dark:text-white text-base text-gray-800 focus:outline-none hover:underline"
                  >
                    Acerca de
                  </Link>
                </li>
              </ul>
            )}

            <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
              {userData ? (
                <div className="relative" onBlur={() => setTimeout(() => setShowUserMenu(false), 200)}>
                  <button
                    onClick={() => setShowUserMenu((prev) => !prev)}
                    className="flex items-center gap-2 bg-paleta1 px-4 py-2 rounded-lg text-sm text-white dark:text-white"
                  >
                    <FaUser className="w-4 h-4" />
                    <span>{userData.nombre}</span>
                    <FaChevronDown className="w-3 h-3" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 flex flex-col bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden z-50">
                      <button
                        onClick={() => {
                          navigate("/dashboard");
                          setShowUserMenu(false);
                        }}
                        className="px-4 py-2 text-left text-xs hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
                      >
                        Mis hábitos
                      </button>
                      <button
                        onClick={() => {
                          navigate("/myAccount");
                          setShowUserMenu(false);
                        }}
                        className="px-4 py-2 text-left text-xs hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
                      >
                        Mi cuenta
                      </button>
                      <button
                        onClick={async () => {
                          await logout();
                          setShowUserMenu(false);
                          navigate('/');
                        }}
                        className="px-4 py-2 text-left text-xs hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
                      >
                        Cerrar sesión
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    to="/sign-up"
                    className="bg-paleta1 text-white px-4 py-2 rounded-lg text-sm hover:bg-paleta2 transition"
                  >
                    Registrarse
                  </Link>
                  <Link
                    to="/sign-in"
                    className="text-gray-800 dark:text-white flex items-center space-x-1 hover:underline underline-offset-4 transition"
                  >
                    <span className="hidden sm:inline text-sm">Iniciar sesión</span>
                  </Link>
                </>
              )}
            </div>

            <div className="flex lg:hidden">
              <button
                onClick={() => setShowMenu(true)}
                className="text-black dark:text-white focus:outline-none focus:ring-2 rounded focus:ring-gray-600"
                aria-label="Abrir menú"
              >
                <svg
                  width={24}
                  height={24}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 6h16M4 12h16M4 18h16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Menú móvil */}
        {showMenu && (
          <div
            id="mobile-menu"
            className="absolute dark:bg-gray-900 z-10 inset-0 lg:hidden bg-white flex flex-col h-screen w-full"
          >
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4 p-4">
              <button
                onClick={() => setShowMenu(false)}
                aria-label="Cerrar menú"
                className="focus:outline-none focus:ring-2 rounded focus:ring-gray-600"
              >
                <svg
                  width={16}
                  height={16}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 16 16"
                >
                  <path d="M4 4L12 12M12 4L4 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="mt-6 p-4 flex-grow flex flex-col justify-between">
              <div>
                {!userData && (
                  <ul className="flex flex-col space-y-6">
                    <li>
                      <Link
                        to="/"
                        onClick={() => setShowMenu(false)}
                        className="dark:text-white text-base text-gray-800 hover:underline"
                      >
                        Inicio
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/aboutus"
                        onClick={() => setShowMenu(false)}
                        className="dark:text-white text-base text-gray-800 hover:underline"
                      >
                        Acerca de
                      </Link>
                    </li>
                  </ul>
                )}

                {userData && (
                  <ul className="flex flex-col space-y-4 mt-6">
                    <li>
                      <button
                        onClick={() => {
                          navigate("/dashboard");
                          setShowMenu(false);
                        }}
                        className="w-full text-left text-gray-800 dark:text-white px-4 py-2 rounded-lg text-xs hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                      >
                        Mis hábitos
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          navigate("/myAccount");
                          setShowMenu(false);
                        }}
                        className="w-full text-left text-gray-800 dark:text-white px-4 py-2 rounded-lg text-xs hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                      >
                        Mi cuenta
                      </button>
                    </li>
                  </ul>
                )}

                {!userData && (
                  <ul className="flex flex-col space-y-4 mt-10">
                    <li>
                      <Link
                        to="/sign-up"
                        onClick={() => setShowMenu(false)}
                        className="bg-paleta1 text-white w-full block text-center px-4 py-2 rounded-lg text-sm hover:bg-paleta2 transition"
                      >
                        Registrarse
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/sign-in"
                        onClick={() => setShowMenu(false)}
                        className="text-gray-800 dark:text-white w-full block text-center px-4 py-2 rounded-lg text-sm border border-gray-300 dark:border-white hover:underline underline-offset-4 transition"
                      >
                        Iniciar sesión
                      </Link>
                    </li>
                  </ul>
                )}
              </div>

              {userData && (
                <div className="mt-6">
                  <button
                    onClick={async () => {
                      await logout();
                      setShowUserMenu(false);
                      navigate('/');
                    }}
                    className="w-full text-left text-red-600 dark:text-red-400 px-4 py-2 rounded-lg text-xs hover:bg-red-100 dark:hover:bg-red-800 transition"
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
