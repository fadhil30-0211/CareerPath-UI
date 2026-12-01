import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PROFESSIONS, type Profession } from "@/data/professions";

export interface AssessmentProfile {
  selectedSkills: string[];
  selectedInterests: string[];
  experienceLevel: "Pemula" | "Menengah" | "Mahir";
  weeklyHours: number;
}

export interface ScoringWeights {
  skillWeight: number; // default 60
  interestWeight: number; // default 40
  minMatchThreshold: number; // default 50
}

export interface ScoredProfession {
  profession: Profession;
  totalScore: number;
  skillScore: number;
  interestScore: number;
  matchedSkills: string[];
  missingSkills: string[];
}

interface CareerContextValue {
  professions: Profession[];
  weights: ScoringWeights;
  allSkills: string[];
  allInterests: string[];
  profile: AssessmentProfile;
  hasCompletedAssessment: boolean;
  targetProfessionId: string;
  completedTopics: string[];
  recommendations: ScoredProfession[];
  saveAssessment: (next: AssessmentProfile) => void;
  setTargetProfession: (id: string) => void;
  toggleTopic: (topicKey: string) => void;
  addProfession: (prof: Omit<Profession, "id" | "slug">) => void;
  updateProfession: (id: string, prof: Omit<Profession, "id" | "slug">) => void;
  deleteProfession: (id: string) => void;
  updateWeights: (next: ScoringWeights) => void;
  resetAllData: () => void;
}

const DEFAULT_PROFILE: AssessmentProfile = {
  selectedSkills: ["TypeScript", "React", "SQL"],
  selectedInterests: ["membangun aplikasi", "logika sistem"],
  experienceLevel: "Menengah",
  weeklyHours: 8,
};

const DEFAULT_WEIGHTS: ScoringWeights = {
  skillWeight: 60,
  interestWeight: 40,
  minMatchThreshold: 50,
};

const STORAGE_KEY = "careerpath_app_state_v2";

const CareerContext = createContext<CareerContextValue | null>(null);

export function useCareer() {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error("useCareer harus dipakai di dalam CareerProvider");
  return ctx;
}

export function CareerProvider({ children }: { children: ReactNode }) {
  const [professions, setProfessions] = useState<Profession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).professions ?? PROFESSIONS;
    } catch {
      // Abaikan
    }
    return PROFESSIONS;
  });

  const [weights, setWeights] = useState<ScoringWeights>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).weights ?? DEFAULT_WEIGHTS;
    } catch {
      // Abaikan
    }
    return DEFAULT_WEIGHTS;
  });

  const [profile, setProfile] = useState<AssessmentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).profile ?? DEFAULT_PROFILE;
    } catch {
      // Abaikan
    }
    return DEFAULT_PROFILE;
  });

  const [hasCompletedAssessment, setHasCompletedAssessment] = useState<boolean>(true);

  const [targetProfessionId, setTargetProfessionId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).targetProfessionId ?? PROFESSIONS[0].id;
    } catch {
      // Abaikan
    }
    return PROFESSIONS[0].id;
  });

  const [completedTopics, setCompletedTopics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved).completedTopics ?? ["prof-1::Layout Flexbox & Grid"];
      }
    } catch {
      // Abaikan
    }
    return ["prof-1::Layout Flexbox & Grid"];
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          professions,
          weights,
          profile,
          targetProfessionId,
          completedTopics,
        })
      );
    } catch {
      // Abaikan
    }
  }, [professions, weights, profile, targetProfessionId, completedTopics]);

  const allSkills = useMemo(
    () => Array.from(new Set(professions.flatMap((p) => p.coreSkills))).sort(),
    [professions]
  );

  const allInterests = useMemo(
    () => Array.from(new Set(professions.flatMap((p) => p.interestTags))).sort(),
    [professions]
  );

  const recommendations = useMemo<ScoredProfession[]>(() => {
    const sWeight = weights.skillWeight / 100;
    const iWeight = weights.interestWeight / 100;

    return professions
      .map((prof) => {
        const matchedSkills = prof.coreSkills.filter((skill) =>
          profile.selectedSkills.includes(skill)
        );
        const missingSkills = prof.coreSkills.filter(
          (skill) => !profile.selectedSkills.includes(skill)
        );

        const rawSkillRatio =
          prof.coreSkills.length > 0 ? matchedSkills.length / prof.coreSkills.length : 0;
        const matchedInterests = prof.interestTags.filter((tag) =>
          profile.selectedInterests.includes(tag)
        );
        const rawInterestRatio =
          prof.interestTags.length > 0
            ? matchedInterests.length / prof.interestTags.length
            : 0;

        const skillScore = Math.round(rawSkillRatio * 100);
        const interestScore = Math.round(rawInterestRatio * 100);
        const totalScore = Math.round(skillScore * sWeight + interestScore * iWeight);

        return {
          profession: prof,
          totalScore,
          skillScore,
          interestScore,
          matchedSkills,
          missingSkills,
        };
      })
      .sort((a, b) => b.totalScore - a.totalScore);
  }, [professions, profile, weights]);

  const saveAssessment = (next: AssessmentProfile) => {
    setProfile(next);
    setHasCompletedAssessment(true);
  };

  const toggleTopic = (topicKey: string) => {
    setCompletedTopics((prev) =>
      prev.includes(topicKey) ? prev.filter((k) => k !== topicKey) : [...prev, topicKey]
    );
  };

  const addProfession = (data: Omit<Profession, "id" | "slug">) => {
    const id = `prof-${Date.now()}`;
    const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    setProfessions((prev) => [{ ...data, id, slug }, ...prev]);
  };

  const updateProfession = (id: string, data: Omit<Profession, "id" | "slug">) => {
    const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    setProfessions((prev) =>
      prev.map((item) => (item.id === id ? { ...data, id, slug } : item))
    );
  };

  const deleteProfession = (id: string) => {
    setProfessions((prev) => prev.filter((item) => item.id !== id));
  };

  const resetAllData = () => {
    setProfessions(PROFESSIONS);
    setWeights(DEFAULT_WEIGHTS);
    setProfile(DEFAULT_PROFILE);
    setCompletedTopics(["prof-1::Layout Flexbox & Grid"]);
    setTargetProfessionId(PROFESSIONS[0].id);
  };

  return (
    <CareerContext.Provider
      value={{
        professions,
        weights,
        allSkills,
        allInterests,
        profile,
        hasCompletedAssessment,
        targetProfessionId,
        completedTopics,
        recommendations,
        saveAssessment,
        setTargetProfession: setTargetProfessionId,
        toggleTopic,
        addProfession,
        updateProfession,
        deleteProfession,
        updateWeights: setWeights,
        resetAllData,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
}