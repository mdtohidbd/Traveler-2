import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

type Props = {
  defaultTab?: "login" | "signup";
};

const AuthCard = ({ defaultTab = "login" }: Props) => {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<"login" | "signup">(defaultTab);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  const { t } = useLanguage();

  return (
    <div className="relative w-full max-w-md">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 -translate-x-1/2 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />
        <div className="absolute right-10 top-40 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <Card className={`bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl shadow-black/30 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <CardHeader>
          <CardTitle className="text-white">{active === "login" ? t('auth.welcome') : t('auth.create')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={active} onValueChange={(v: string) => setActive(v as "login" | "signup")} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white/10">
              <TabsTrigger value="login">{t('auth.login')}</TabsTrigger>
              <TabsTrigger value="signup">{t('auth.signup')}</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="mt-4"><LoginForm /></TabsContent>
            <TabsContent value="signup" className="mt-4"><SignupForm /></TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!email || !password) {
      toast({ title: t('auth.fillAll') });
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      toast({ title: t('auth.loggedIn') });
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="rounded-lg bg-white/5 p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40">
        <Input
          type="email"
          placeholder={t('auth.email')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-white/10 text-white placeholder:text-white/60 border-white/20"
          required
        />
      </div>
      <div className="relative rounded-lg bg-white/5 p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40">
        <Input
          type={show ? "text" : "password"}
          placeholder={t('auth.password')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-white/10 text-white placeholder:text-white/60 border-white/20 pr-12"
          required
        />
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((s) => !s)}
          className="absolute right-2 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-md border border-white/20 bg-black/20 text-white shadow-sm hover:bg-black/30 transition-transform hover:scale-105"
        >
          {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      <Button type="submit" className="w-full relative overflow-hidden shadow-lg shadow-yellow-500/20 transition-transform hover:scale-[1.02] active:scale-[0.98]" disabled={loading}>
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> {t('auth.loggingIn')}
          </span>
        ) : (
          t('auth.login')
        )}
      </Button>
    </form>
  );
};

const SignupForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      alert("Account created (demo)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="rounded-lg bg-white/5 p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40">
        <Input
          type="text"
          placeholder={t('auth.fullName')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-white/10 text-white placeholder:text-white/60 border-white/20"
          required
        />
      </div>
      <div className="rounded-lg bg-white/5 p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40">
        <Input
          type="email"
          placeholder={t('auth.email')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-white/10 text-white placeholder:text-white/60 border-white/20"
          required
        />
      </div>
      <div className="relative rounded-lg bg-white/5 p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40">
        <Input
          type={showPass ? "text" : "password"}
          placeholder={t('auth.password')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-white/10 text-white placeholder:text-white/60 border-white/20 pr-12"
          required
        />
        <button
          type="button"
          aria-label={showPass ? "Hide password" : "Show password"}
          onClick={() => setShowPass((s) => !s)}
          className="absolute right-2 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-md border border-white/20 bg-black/20 text-white shadow-sm hover:bg-black/30 transition-transform hover:scale-105"
        >
          {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      <div className="relative rounded-lg bg-white/5 p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40">
        <Input
          type={showConfirm ? "text" : "password"}
          placeholder={t('auth.confirmPassword')}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="bg-white/10 text-white placeholder:text-white/60 border-white/20 pr-12"
          required
        />
        <button
          type="button"
          aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
          onClick={() => setShowConfirm((s) => !s)}
          className="absolute right-2 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-md border border-white/20 bg-black/20 text-white shadow-sm hover:bg-black/30 transition-transform hover:scale-105"
        >
          {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      <Button type="submit" className="w-full relative overflow-hidden shadow-lg shadow-yellow-500/20 transition-transform hover:scale-[1.02] active:scale-[0.98]" disabled={loading}>
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> {t('auth.creating')}
          </span>
        ) : (
          t('auth.signup')
        )}
      </Button>
    </form>
  );
};

export default AuthCard;
