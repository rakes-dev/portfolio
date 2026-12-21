import Desktop from "@/components/Desktop";
import profile from "@/data/profile.json";
import { getGitHub } from "@/lib/github";
export const revalidate = 3600;
export default async function Page() {
    const resume = `${process.env.BASE_PATH || ""}${profile.resume}`;
    return <Desktop profile={{ ...profile, resume }} github={await getGitHub("rakes-dev")} />;
}
