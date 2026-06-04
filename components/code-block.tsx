import { cn } from "@/lib/utils"

export default function CodeBlock() {
  return (
    <pre
      className={cn(
        "rounded-lg bg-black/20 px-6 py-8 font-mono text-sm text-white shadow-lg",
        "overflow-x-auto border border-white/10 backdrop-blur-sm"
      )}
    >
      <code>
        <span className="text-[#00ffaa]">async</span>{" "}
        <span className="text-[#00ccaa]">function</span>{" "}
        <span className="text-[#00ccff]">getUserData</span>(
        <span className="text-[#ffaa00]">id</span>) {"{"}
        {"\n"}
        {"  "}
        <span className="text-[#ffaa00]">try</span> {"{"}
        {"\n"}
        {"    "}
        <span className="text-[#ffaa00]">const</span>{" "}
        <span className="text-[#ff6600]">response</span> ={" "}
        <span className="text-[#00ffaa]">await</span>{" "}
        <span className="text-[#ffaa00]">fetch</span>(
        <span className="text-[#66ccff]">{"`/api/users/${id}`"}</span>);
        {"\n"}
        {"    "}
        <span className="text-[#ffaa00]">if</span> (!response.ok){" "}
        <span className="text-[#ffaa00]">throw</span>{" "}
        <span className="text-[#ff6600]">new</span>{" "}
        <span className="text-[#ff6600]">Error</span>(
        <span className="text-[#66ccff]">{"'Erreur réseau'"}</span>);
        {"\n"}
        {"\n"}
        {"    "}
        <span className="text-[#ffaa00]">const</span>{" "}
        <span className="text-[#ff6600]">data</span> ={" "}
        <span className="text-[#00ffaa]">await</span> response.json();
        {"\n"}
        {"    "}
        <span className="text-[#ffaa00]">return</span> {"{"} id: data.id, name:
        data.name, email: data.email {"}"}
        {"\n"}
        {"  "}
        {"}"} <span className="text-[#ffaa00]">catch</span>(
        <span className="text-[#ff6600]">error</span>) {"{"}
        {"\n"}
        {"    "}
        <span className="text-[#ffaa00]">console</span>.
        <span className="text-[#ff6600]">error</span>(
        <span className="text-[#66ccff]">{"'Erreur lors du chargement:'"}</span>
        , error);
        {"\n"}
        {"    "}
        <span className="text-[#ffaa00]">return</span> {"{"} {"}"};{"\n"}
        {"  "}
        {"}"}
        {"\n"}
        {"}"}
      </code>
    </pre>
  )
}
