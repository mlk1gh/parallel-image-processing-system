import React, { useState, useRef } from "react";
import { useListOperations, useProcessImage, useHealthCheck, ProcessImageRequestOperation } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Activity, Upload, Zap, Clock, Cpu, FileImage, Settings2, BarChart2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function LabDashboard() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedOperation, setSelectedOperation] = useState<ProcessImageRequestOperation>(ProcessImageRequestOperation.grayscale);
  const [blurRadius, setBlurRadius] = useState<number>(3);
  const [threshold, setThreshold] = useState<number>(128);
  const [resizeWidth, setResizeWidth] = useState<number>(800);
  const [resizeHeight, setResizeHeight] = useState<number>(600);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: operationsList, isLoading: isOpsLoading } = useListOperations();
  const { data: healthData } = useHealthCheck();
  const processImageMutation = useProcessImage();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);

    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target?.result as string);
      processImageMutation.reset();
    };
    reader.readAsDataURL(file);
  };

  const handleProcess = () => {
    if (!imagePreview) return;

    processImageMutation.mutate({
      data: {
        imageData: imagePreview,
        operation: selectedOperation,
        params: {
          blurRadius,
          threshold,
          resizeWidth,
          resizeHeight
        }
      }
    });
  };

  const currentOperationDef = operationsList?.operations.find(o => o.id === selectedOperation);

  const chartData = processImageMutation.data ? [
    { name: 'Sequential', time: processImageMutation.data.sequentialTimeMs, color: 'hsl(var(--chart-2))' },
    { name: 'Parallel', time: processImageMutation.data.parallelTimeMs, color: 'hsl(var(--chart-1))' }
  ] : [];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-mono">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">
              <Cpu size={20} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight uppercase">Parallel Image Processing System</h1>
              <div className="text-xs text-muted-foreground flex items-center gap-2">
                <span>LAB-01</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${healthData?.status === 'ok' ? 'bg-primary' : 'bg-muted'}`} />
                  {healthData?.status === 'ok' ? 'SYSTEM ONLINE' : 'OFFLINE'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Controls */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="bg-card border-border shadow-md">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm uppercase tracking-wider flex items-center gap-2 text-muted-foreground">
                <Upload size={16} /> Input Source
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
                  ${imagePreview ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/50'}`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/jpeg,image/png,image/webp" 
                  onChange={handleImageUpload}
                />
                {imagePreview ? (
                  <div className="space-y-2">
                    <FileImage className="mx-auto text-primary" size={32} />
                    <p className="text-xs truncate">{imageFile?.name}</p>
                    <Button variant="secondary" size="sm" className="w-full text-xs">Change Source</Button>
                  </div>
                ) : (
                  <div className="space-y-2 text-muted-foreground">
                    <Upload className="mx-auto" size={32} />
                    <p className="text-xs">Select or drag image file</p>
                    <p className="text-[10px] opacity-70">JPEG, PNG, WEBP</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-md">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm uppercase tracking-wider flex items-center gap-2 text-muted-foreground">
                <Settings2 size={16} /> Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground">Operation</Label>
                <Select 
                  value={selectedOperation} 
                  onValueChange={(val) => setSelectedOperation(val as ProcessImageRequestOperation)}
                  disabled={isOpsLoading}
                >
                  <SelectTrigger className="font-mono text-sm bg-background">
                    <SelectValue placeholder="Select operation" />
                  </SelectTrigger>
                  <SelectContent>
                    {operationsList?.operations.map(op => (
                      <SelectItem key={op.id} value={op.id} className="font-mono text-sm">
                        {op.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {currentOperationDef && (
                  <p className="text-xs text-muted-foreground bg-muted p-2 rounded border border-border/50">
                    {currentOperationDef.description}
                  </p>
                )}
              </div>

              {/* Params based on operation */}
              {selectedOperation === ProcessImageRequestOperation.blur && (
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-xs uppercase text-muted-foreground">Blur Radius</Label>
                    <span className="text-xs text-primary font-bold">{blurRadius}px</span>
                  </div>
                  <Slider 
                    value={[blurRadius]} 
                    min={1} max={10} step={1} 
                    onValueChange={(vals) => setBlurRadius(vals[0])} 
                  />
                </div>
              )}

              {selectedOperation === ProcessImageRequestOperation.threshold && (
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-xs uppercase text-muted-foreground">Threshold</Label>
                    <span className="text-xs text-primary font-bold">{threshold}</span>
                  </div>
                  <Slider 
                    value={[threshold]} 
                    min={0} max={255} step={1} 
                    onValueChange={(vals) => setThreshold(vals[0])} 
                  />
                </div>
              )}

              {selectedOperation === ProcessImageRequestOperation.resize && (
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase text-muted-foreground">Width</Label>
                    <Input 
                      type="number" 
                      value={resizeWidth} 
                      onChange={(e) => setResizeWidth(Number(e.target.value))}
                      className="font-mono text-sm bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase text-muted-foreground">Height</Label>
                    <Input 
                      type="number" 
                      value={resizeHeight} 
                      onChange={(e) => setResizeHeight(Number(e.target.value))}
                      className="font-mono text-sm bg-background"
                    />
                  </div>
                </div>
              )}

              <Button 
                onClick={handleProcess} 
                disabled={!imagePreview || processImageMutation.isPending}
                className="w-full font-bold uppercase tracking-wider h-12 relative overflow-hidden group"
              >
                {processImageMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <Spinner size="sm" className="text-primary-foreground" /> PROCESSING...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Zap size={16} /> EXECUTE
                  </span>
                )}
                {/* Decorative scanning line effect */}
                {processImageMutation.isPending && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
                )}
              </Button>

              {processImageMutation.isError && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive">
                  <AlertTitle className="text-sm uppercase font-bold">Execution Failed</AlertTitle>
                  <AlertDescription className="text-xs font-mono">
                    {processImageMutation.error?.error || "An unknown error occurred during processing."}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Visualization & Results */}
        <div className="lg:col-span-9 space-y-6 flex flex-col">
          
          {/* Main Visualizer */}
          <Card className="bg-card border-border shadow-md flex-1 min-h-[400px] flex flex-col overflow-hidden">
            <CardHeader className="border-b border-border bg-muted/30 py-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm uppercase tracking-wider flex items-center gap-2 text-muted-foreground">
                <Activity size={16} /> Visualizer Output
              </CardTitle>
              {processImageMutation.data && (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 font-mono">
                  {processImageMutation.data.imageWidth}x{processImageMutation.data.imageHeight} px
                </Badge>
              )}
            </CardHeader>
            <CardContent className="flex-1 p-0 relative bg-background/50 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
              {!imagePreview ? (
                <div className="col-span-full flex flex-col items-center justify-center p-12 h-full bg-card/50">
                  <div className="max-w-2xl space-y-6">
                    <div className="flex items-center justify-center mb-6">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                        <Cpu size={32} className="text-primary" />
                      </div>
                    </div>
                    
                    <div className="text-center space-y-2">
                      <h2 className="text-xl font-bold uppercase tracking-widest text-foreground">Parallel Image Processing Framework</h2>
                      <p className="text-sm text-muted-foreground font-mono">SYSTEM INITIALIZED • AWAITING INPUT</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                      <div className="border border-border bg-background/50 p-4 rounded text-sm space-y-2">
                        <h3 className="font-bold text-primary uppercase text-xs flex items-center gap-2"><Activity size={14}/> System Purpose</h3>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          This instrument demonstrates the performance gains achieved by utilizing parallel compute architectures for matrix operations. By dividing image processing workloads across multiple execution threads, significant latency reductions can be observed compared to sequential processing.
                        </p>
                      </div>
                      <div className="border border-border bg-background/50 p-4 rounded text-sm space-y-2">
                        <h3 className="font-bold text-primary uppercase text-xs flex items-center gap-2"><Zap size={14}/> Usage Instructions</h3>
                        <ol className="text-muted-foreground text-xs space-y-1 list-decimal list-inside ml-2">
                          <li>Upload a source image signal (JPEG/PNG/WEBP).</li>
                          <li>Select an algorithmic operation from the configuration panel.</li>
                          <li>Adjust mathematical parameters if required by the operation.</li>
                          <li>Execute the process to observe comparative telemetry.</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="relative p-4 flex flex-col">
                    <div className="absolute top-2 left-2 z-10">
                      <Badge variant="outline" className="bg-background/80 backdrop-blur-sm uppercase text-[10px]">Source Signal</Badge>
                    </div>
                    <div className="flex-1 flex items-center justify-center border border-border/50 bg-black/20 rounded overflow-hidden">
                      <img src={imagePreview} alt="Original" className="max-w-full max-h-[500px] object-contain" />
                    </div>
                  </div>
                  <div className="relative p-4 flex flex-col">
                    <div className="absolute top-2 left-2 z-10">
                      <Badge variant="outline" className="bg-background/80 backdrop-blur-sm uppercase text-[10px] border-primary text-primary">Processed Output</Badge>
                    </div>
                    <div className="flex-1 flex items-center justify-center border border-primary/20 bg-primary/5 rounded overflow-hidden relative">
                      {processImageMutation.isPending && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
                          <Spinner size="lg" className="text-primary mb-4" />
                          <div className="text-xs uppercase tracking-widest text-primary animate-pulse">Computing Matrix...</div>
                        </div>
                      )}
                      {processImageMutation.data ? (
                        <img src={processImageMutation.data.outputImageData} alt="Processed" className="max-w-full max-h-[500px] object-contain" />
                      ) : !processImageMutation.isPending && (
                        <div className="text-muted-foreground/50 flex flex-col items-center">
                          <Activity size={32} className="mb-2" />
                          <span className="text-xs uppercase">Awaiting Execution</span>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Telemetry / Results */}
          {processImageMutation.data && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <Card className="bg-card border-border md:col-span-2">
                <CardHeader className="py-3 border-b border-border bg-muted/30">
                  <CardTitle className="text-sm uppercase tracking-wider flex items-center gap-2 text-muted-foreground">
                    <BarChart2 size={16} /> Performance Telemetry
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 pb-2">
                  <div className="h-[180px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                        <XAxis type="number" unit="ms" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis dataKey="name" type="category" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} width={80} />
                        <Tooltip 
                          cursor={{fill: 'hsl(var(--muted))', opacity: 0.4}}
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '4px', fontFamily: 'monospace' }}
                          formatter={(value: number) => [`${value} ms`, 'Time']}
                        />
                        <Bar dataKey="time" radius={[0, 4, 4, 0]} barSize={32}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader className="py-3 border-b border-border bg-muted/30">
                  <CardTitle className="text-sm uppercase tracking-wider flex items-center gap-2 text-muted-foreground">
                    <Zap size={16} /> Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 flex flex-col items-center justify-center space-y-6">
                  
                  <div className="text-center">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Speedup Factor</div>
                    <div className="text-4xl font-bold text-primary tabular-nums tracking-tighter">
                      {processImageMutation.data.speedup.toFixed(2)}x
                    </div>
                    <div className="text-xs text-primary/80 uppercase tracking-wider mt-1">Faster Processing</div>
                  </div>

                  <div className="w-full space-y-3 pt-4 border-t border-border">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground flex items-center gap-1"><Clock size={14}/> Seq:</span>
                      <span className="font-mono text-accent">{processImageMutation.data.sequentialTimeMs}ms</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground flex items-center gap-1"><Clock size={14}/> Par:</span>
                      <span className="font-mono text-primary">{processImageMutation.data.parallelTimeMs}ms</span>
                    </div>
                  </div>

                </CardContent>
              </Card>

              <Card className="bg-card border-border md:col-span-3">
                <CardHeader className="py-3 border-b border-border bg-muted/30">
                  <CardTitle className="text-sm uppercase tracking-wider flex items-center gap-2 text-muted-foreground">
                    <Cpu size={16} /> Parallel Strategy Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-foreground/80 leading-relaxed border-l-2 border-primary pl-4 py-1">
                    {processImageMutation.data.parallelStrategy}
                  </p>
                </CardContent>
              </Card>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}
