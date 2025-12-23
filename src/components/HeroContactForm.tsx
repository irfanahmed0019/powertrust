import { Button } from "@/components/ui/button";
import { useState } from "react";

const HeroContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        suburb: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Hero Form submitted:", formData);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="relative z-20 w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
            {/* Header */}
            <div className="bg-[#0ea5e9] p-6 text-center text-white">
                <h3 className="text-xl font-bold uppercase leading-tight md:text-2xl">
                    HOW CAN WE HELP? <span className="inline-block">🙂</span>
                </h3>
                <p className="mt-2 text-sm font-light text-white/90">
                    Whether that finding the right products, repairing, replacing, or
                    installing new ones - we are here for you for anything electrical big
                    or small!
                </p>
                <p className="mt-4 text-xs font-medium">
                    Send us a message below and let's have a chat about what you need!
                </p>
            </div>

            {/* Form */}
            <div className="bg-white p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20"
                        required
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20"
                        required
                    />
                    <input
                        type="text"
                        name="suburb"
                        placeholder="Suburb"
                        value={formData.suburb}
                        onChange={handleChange}
                        className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="What can we help you with?"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full resize-none rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/20"
                    />

                    <Button
                        type="submit"
                        className="w-full bg-[#0ea5e9] text-base font-bold uppercase tracking-wide text-white hover:bg-[#0284c7]"
                        size="lg"
                    >
                        GET HELP NOW
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default HeroContactForm;
