import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MousePointer, Scroll, Search, CheckCircle, AlertTriangle } from "lucide-react";

interface OrientationsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const OrientationsModal = ({ isOpen, onClose }: OrientationsModalProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                        Como utilizar as receitas na sua dieta
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Passo 1 */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                1
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <MousePointer className="h-7 w-7 text-blue-500" />
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Clique na refeição que quer substituir no <span className="text-blue-600 font-bold">Webdiet</span>
                                    </h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    Navegue pelo seu plano alimentar e identifique qual refeição deseja trocar por uma de nossas receitas.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Passo 2 */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200 shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                2
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <Scroll className="h-7 w-7 text-purple-500" />
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Role a página e veja a quantidade de <span className="text-orange-500 font-bold">calorias</span> daquela refeição
                                    </h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    Desça na página da refeição selecionada para visualizar todos os detalhes nutricionais, especialmente as calorias.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Passo 3 */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-pink-50 to-red-50 p-6 rounded-2xl border border-pink-200 shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-red-500"></div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                3
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <Search className="h-7 w-7 text-pink-500" />
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Veja a receita que melhor se adequa às <span className="text-orange-500 font-bold">calorias</span> da refeição substituída
                                    </h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    Compare as calorias da refeição original com nossas receitas para encontrar a melhor opção nutricional.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Passo 4 */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200 shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-500"></div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                4
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <AlertTriangle className="h-7 w-7 text-amber-600" />
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Faça essas substituições de forma <span className="text-amber-600 font-bold">esporádica</span>
                                    </h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    Por mais que tenha a mesma quantidade calórica, a maioria das receitas possuem menos proteína que a refeição prevista na dieta!
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* REFEIÇÃO 02 - EXATAMENTE COMO ESTAVA */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Essa é a refeição prevista no seu Web Diet:
                        </h3>
                    </div>

                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm bg-orange-100 px-2 py-1 rounded">🍽️</span>
                                <span className="font-semibold">13:30 - REFEIÇÃO 02</span>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg mb-4">
                            <h4 className="font-semibold mb-3">Macronutrientes</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="border-2 border-orange-300 bg-orange-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <span className="text-orange-500">⚡</span>
                                        <span className="font-semibold">184 calorias</span>
                                    </div>
                                </div>
                                <div className="bg-gray-100 p-3 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <span className="text-orange-500">🥩</span>
                                        <span className="font-semibold">24.5g proteínas</span>
                                    </div>
                                </div>
                                <div className="bg-gray-100 p-3 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <span className="text-orange-500">🍞</span>
                                        <span className="font-semibold">21.5g carboidratos</span>
                                    </div>
                                </div>
                                <div className="bg-gray-100 p-3 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <span className="text-orange-500">🥑</span>
                                        <span className="font-semibold">0.0g lipídios</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Exemplo da Receita */}
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200 shadow-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl">🎯</span>
                            <h3 className="text-2xl font-bold text-gray-800">Essa é a receita que você quer incluir:</h3>
                        </div>

                        {/* Receita Recomendada */}
                        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-amber-200 shadow-lg">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-2xl font-bold text-amber-800">Fudge de Chocolate e Amendoim</h4>
                                <button className="text-gray-400 hover:text-gray-600 transition-colors">×</button>
                            </div>

                            <div className="flex flex-wrap gap-3 mb-6">
                                <span className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold border border-amber-200">Sobremesa</span>
                                <span className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold border border-amber-200">Stevia</span>
                                <span className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold border border-amber-200">Adoçado com Stevia</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-200">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-blue-500 text-xl">📊</span>
                                        <span className="font-semibold text-lg text-blue-800">Rendimento</span>
                                    </div>
                                    <span className="text-lg text-blue-700 font-medium">6 porções (214g)</span>
                                </div>
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-green-500 text-xl">🍽️</span>
                                        <span className="font-semibold text-lg text-green-800">Porção</span>
                                    </div>
                                    <span className="text-lg text-green-700 font-medium">35g</span>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-200">
                                <h5 className="font-bold text-lg mb-4 text-purple-800 text-center">Informações Nutricionais</h5>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                                    <div className="bg-white/80 p-3 rounded-lg border border-purple-200">
                                        <div className="text-2xl font-bold text-amber-600">180</div>
                                        <div className="text-sm text-amber-700 font-medium">kcal</div>
                                    </div>
                                    <div className="bg-white/80 p-3 rounded-lg border border-purple-200">
                                        <div className="text-xl font-bold text-blue-600">5.2g</div>
                                        <div className="text-sm text-blue-700 font-medium">Proteína</div>
                                    </div>
                                    <div className="bg-white/80 p-3 rounded-lg border border-purple-200">
                                        <div className="text-xl font-bold text-green-600">10.4g</div>
                                        <div className="text-sm text-green-700 font-medium">Carboidrato</div>
                                    </div>
                                    <div className="bg-white/80 p-3 rounded-lg border border-purple-200">
                                        <div className="text-xl font-bold text-purple-600">12.8g</div>
                                        <div className="text-sm text-purple-700 font-medium">Gordura</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card de Diferença de Calorias */}
                        <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200 shadow-lg">
                            <div className="flex items-center gap-4 mb-4">
                                <CheckCircle className="h-8 w-8 text-green-500" />
                                <h4 className="text-xl font-bold text-green-800">Perfeito para substituir!</h4>
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600 mb-2">
                                    Diferença: apenas 4 calorias!
                                </div>
                                <div className="text-lg text-green-700 mb-4">
                                    Sua refeição: <span className="font-bold">184 kcal</span> | Receita: <span className="font-bold">180 kcal</span>
                                </div>
                                <div className="bg-green-100 p-4 rounded-lg border border-green-300">
                                    <p className="text-green-800 font-medium">
                                        ✅ <span className="font-bold">Você pode fazer essa substituição esporadicamente com segurança!</span>
                                    </p>
                                    <p className="text-green-700 text-sm mt-2">
                                        Esta receita é ideal para substituir sua refeição de 184 kcal, mantendo seu plano nutricional equilibrado.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};