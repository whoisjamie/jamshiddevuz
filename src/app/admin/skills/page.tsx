"use client"

import { useEffect, useState } from "react"
import { Plus, Trash2, Save, GripVertical, X } from "lucide-react"

import { SkillGroup } from "@/types/project"
import { getAdminSkills, updateAdminSkills } from "@/lib/services/admin-service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const ICON_OPTIONS = [
    "Smartphone", "Code2", "Server", "Database", "Layout",
    "Terminal", "Wrench", "Globe", "Cpu", "BookOpen",
]

const DEFAULT_GROUP: SkillGroup = { title: "", iconName: "Code2", skills: [] }

export default function AdminSkillsPage() {
    const [groups, setGroups] = useState<SkillGroup[]>([])
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [dirty, setDirty] = useState(false)
    const [newSkills, setNewSkills] = useState<Record<number, string>>({})
    const [saveMessage, setSaveMessage] = useState<{ kind: "success" | "error"; text: string } | null>(null)

    useEffect(() => {
        let active = true
        getAdminSkills().then(data => {
            if (!active) return
            setGroups(data.length > 0 ? data : [{ ...DEFAULT_GROUP }])
            setLoading(false)
        })
        return () => { active = false }
    }, [])

    const mark = () => setDirty(true)

    const updateGroup = (idx: number, patch: Partial<SkillGroup>) => {
        setGroups(prev => prev.map((g, i) => i === idx ? { ...g, ...patch } : g))
        mark()
    }

    const addGroup = () => {
        setGroups(prev => [...prev, { ...DEFAULT_GROUP }])
        mark()
    }

    const removeGroup = (idx: number) => {
        setGroups(prev => prev.filter((_, i) => i !== idx))
        mark()
    }

    const addSkill = (idx: number) => {
        const skill = (newSkills[idx] ?? "").trim()
        if (!skill) return
        updateGroup(idx, { skills: [...groups[idx].skills, skill] })
        setNewSkills(prev => ({ ...prev, [idx]: "" }))
    }

    const removeSkill = (groupIdx: number, skillIdx: number) => {
        const skills = groups[groupIdx].skills.filter((_, i) => i !== skillIdx)
        updateGroup(groupIdx, { skills })
    }

    const handleSave = async () => {
        setSaving(true)
        setSaveMessage(null)
        const result = await updateAdminSkills(groups)
        setSaving(false)
        if (result.ok) {
            setDirty(false)
            setSaveMessage({ kind: "success", text: "Skills saved." })
        } else {
            setSaveMessage({ kind: "error", text: result.error ?? "Failed to save skills." })
        }
    }

    if (loading) {
        return <div className="p-8 text-muted-foreground">Loading skills...</div>
    }

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Skills</h1>
                    <p className="text-sm text-muted-foreground">Manage skill groups shown on the public skills page.</p>
                </div>
                <Button onClick={handleSave} disabled={saving || !dirty} className="min-w-[120px]">
                    <Save className="mr-2 h-4 w-4" />
                    {saving ? "Saving…" : "Save Changes"}
                </Button>
            </div>

            {saveMessage && (
                <p
                    role="status"
                    className={`rounded-md p-3 text-sm ${
                        saveMessage.kind === "success"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-destructive/10 text-destructive"
                    }`}
                >
                    {saveMessage.text}
                </p>
            )}

            <div className="space-y-4">
                {groups.map((group, idx) => (
                    <Card key={idx} className="border-border/40">
                        <CardHeader className="pb-3">
                            <div className="flex items-center gap-3">
                                <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground" />
                                <CardTitle className="flex-1 text-base">
                                    <Input
                                        value={group.title}
                                        onChange={e => updateGroup(idx, { title: e.target.value })}
                                        placeholder="Group title (e.g. Mobile Development)"
                                        className="font-semibold"
                                    />
                                </CardTitle>
                                <div className="flex items-center gap-2">
                                    <select
                                        value={group.iconName}
                                        onChange={e => updateGroup(idx, { iconName: e.target.value })}
                                        className="flex h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
                                    >
                                        {ICON_OPTIONS.map(icon => (
                                            <option key={icon} value={icon}>{icon}</option>
                                        ))}
                                    </select>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:bg-destructive/10"
                                        onClick={() => removeGroup(idx)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                                    >
                                        {skill}
                                        <button
                                            type="button"
                                            onClick={() => removeSkill(idx, sIdx)}
                                            className="ml-1 rounded-full hover:text-destructive"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <div className="space-y-1 flex-1">
                                    <Label className="sr-only">Add skill</Label>
                                    <Input
                                        value={newSkills[idx] ?? ""}
                                        onChange={e => setNewSkills(prev => ({ ...prev, [idx]: e.target.value }))}
                                        onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addSkill(idx) } }}
                                        placeholder="Add a skill and press Enter"
                                    />
                                </div>
                                <Button type="button" variant="outline" onClick={() => addSkill(idx)}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Button variant="outline" onClick={addGroup} className="w-full border-dashed">
                <Plus className="mr-2 h-4 w-4" /> Add Skill Group
            </Button>
        </div>
    )
}
