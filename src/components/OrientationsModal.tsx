import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface OrientationsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const OrientationsModal = ({ isOpen, onClose }: OrientationsModalProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center mb-4">
                        Como usar o Webdiet
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-3">
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-xl font-semibold text-gray-800">
                            1- Clique na refeição que quer substituir no <span className="text-green-500 font-bold">Webdiet</span>
                        </h3>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-xl font-semibold text-gray-800">
                            2- Role a página e veja a quantidade de <span className="text-orange-500 font-bold">calorias</span> daquela refeição
                        </h3>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-xl font-semibold text-gray-800">
                            3- Veja a receita que melhor se adequa às <span className="text-orange-500 font-bold">calorias</span> da refeição substituída
                        </h3>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Exemplo:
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
                                        <span className="font-semibold">21.5g carbos</span>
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

                        <div className="bg-white p-4 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold">Fudge de chocolate e amendoim</h4>
                                <button className="text-gray-400">×</button>
                            </div>

                            <div className="flex gap-2 mb-3">
                                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">Sobremesa</span>
                                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">Stevia</span>
                                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">Adoçado com Stevia</span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-orange-500">📊</span>
                                        <span className="font-semibold text-sm">Rendimento</span>
                                    </div>
                                    <span className="text-sm text-gray-600">6 porções (214g)</span>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-orange-500">🍽️</span>
                                        <span className="font-semibold text-sm">Porção</span>
                                    </div>
                                    <span className="text-sm text-gray-600">35g</span>
                                </div>
                            </div>

                            <div>
                                <h5 className="font-semibold mb-2">Informações Nutricionais</h5>
                                <div className="grid grid-cols-4 gap-4 text-center">
                                    <div>
                                        <div className="text-orange-500 font-bold text-lg">180</div>
                                        <div className="text-xs text-gray-600">kcal</div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">5.2g</div>
                                        <div className="text-xs text-gray-600">Proteína</div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">10.4g</div>
                                        <div className="text-xs text-gray-600">Carboidrato</div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">12.8g</div>
                                        <div className="text-xs text-gray-600">Gordura</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};