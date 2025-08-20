import { Plus } from 'lucide-react';
import logo from '../assets/in-orbit-logo.svg';
import letStart from '../assets/rocket-launch-illustration.svg';
import { Button } from './ui/button';
import { DialogTrigger } from './ui/dialog';

export function EmptyGoals() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-8">
      <img alt="in.orbit" src={logo} />
      <img alt="in.orbit" src={letStart} />
      <p className="max-w-80 text-center text-zinc-300 leading-relaxed">
        Você ainda não cadastrou nenhuma meta, que tal cadastrar uma agora
        mesmo?
      </p>

      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" />
          Cadastrar Meta
        </Button>
      </DialogTrigger>
    </div>
  );
}
