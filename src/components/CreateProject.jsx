import { useState } from "react";

export default function CreateProject({ onCancel, onSave }) {

    const [form, setForm] = useState({
        title: "",
        description: "",
        dueDate: ""
    });

    function handleChange(identifier, value) {
        setForm(prevForm => ({
            ...prevForm,
            [identifier]: value
        }));
    }

    function handleSave() {
        onSave(form);
    }

    return (
        <div className="w-full">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li>
                    <button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>
                        Cancel
                    </button>
                </li>
                <li>
                    <button
                        className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
                        onClick={handleSave}
                    >
                        Save
                    </button>
                </li>
            </menu>
            <div>
                <p className="flex flex-col gap-1 my-4">
                    <label className="text-sm font-bold uppercase text-stone-500">Title</label>
                    <input
                        type="text"
                        className="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
                        value={form.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                    />
                </p>
                <p className="flex flex-col gap-1 my-4">
                    <label className="text-sm font-bold uppercase text-stone-500">Description</label>
                    <textarea
                        className="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
                        rows="4"
                        value={form.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                    ></textarea>
                </p>
                <p className="flex flex-col gap-1 my-4">
                    <label className="text-sm font-bold uppercase text-stone-500">Due Date</label>
                    <input
                        type="date"
                        className="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
                        value={form.dueDate}
                        onChange={(e) => handleChange('dueDate', e.target.value)}
                    />
                </p>
            </div>
        </div>
    );
}
