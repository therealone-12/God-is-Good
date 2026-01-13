
import { UserProfile } from '../types';

export const simulateLinkedInAuth = (): Promise<UserProfile> => {
  return new Promise((resolve) => {
    // Simulate network delay for OAuth flow
    setTimeout(() => {
      resolve({
        name: "António Manuel",
        experience: "5 anos como Engenheiro de Redes na Unitel, Luanda. Especialista em infraestrutura Cisco e segurança de redes.",
        education: "Licenciatura em Engenharia Informática - Universidade Agostinho Neto (UAN)",
        preferredCountries: ["Portugal", "Brasil", "Canadá"],
        skills: ["Cisco CCNA", "Python", "Segurança de Redes", "Gestão de Projetos"]
      });
    }, 1500);
  });
};
