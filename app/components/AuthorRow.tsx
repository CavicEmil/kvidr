import { publicUrl } from "../api/storage";

type Props = {
  profile: { name: string; profile_image_path: string | null } | null;
  meta?: React.ReactNode;   // date · coordinates, passed in by each caller
  compact?: boolean;
};

export default function AuthorRow({ profile, meta, compact }: Props) {
  const avatarUrl = profile?.profile_image_path
    ? publicUrl("avatars", profile.profile_image_path)
    : null;

  return (
    <div className="flex items-center gap-3">
      {avatarUrl ? (
        <img src={avatarUrl} alt="" className="size-10 rounded-full object-cover" />
      ) : (
        <span aria-hidden="true"
          className="size-10 rounded-full bg-herbes-prevence text-white-lilac 
                     flex items-center justify-center font-heading">
          {(profile?.name ?? "?").charAt(0).toUpperCase()}
        </span>
      )}
      <div>
        <p className="text-small font-medium">
          Spottet af {profile?.name ?? "ukendt bruger"}
        </p>
        {meta && <p className="text-small text-neutral-600 dark:text-neutral-400">{meta}</p>}
      </div>
    </div>
  );
}