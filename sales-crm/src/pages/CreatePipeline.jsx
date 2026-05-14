import { useState } from 'react';
import { 
  Steps, 
  Form, 
  Input, 
  Select as AntSelect, 
  Button, 
  Card, 
  Row, 
  Col, 
  DatePicker, 
  InputNumber, 
  Typography,
  Space,
  Divider,
  Badge
} from 'antd';
import { 
  ArrowLeftOutlined, 
  ArrowRightOutlined, 
  SaveOutlined, 
  PlusOutlined, 
  DeleteOutlined,
  CheckCircleFilled,
  UserOutlined,
  NodeIndexOutlined,
  ContainerOutlined
} from '@ant-design/icons';
import { 
  SHIPPING_MODE_OPTIONS, 
  SERVICE_TYPE_OPTIONS, 
  INCOTERM_OPTIONS,
  COMMODITY_OPTIONS, 
  PORT_OPTIONS, 
  SALESPERSON_OPTIONS, 
  FOLLOWUP_ACTION_OPTIONS,
} from '../constants/options';

const { Title, Text } = Typography;

export default function CreatePipeline({ onNavigate }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const [followup, setFollowup] = useState('Yes');

  const steps = [
    { 
      title: 'Identity', 
      icon: <UserOutlined />, 
      content: <IdentityForm /> 
    },
    { 
      title: 'Service', 
      icon: <NodeIndexOutlined />, 
      content: <ServiceForm /> 
    },
    { 
      title: 'Finalize', 
      icon: <ContainerOutlined />, 
      content: <FinalizeForm followup={followup} setFollowup={setFollowup} /> 
    },
  ];

  const next = () => setCurrentStep(currentStep + 1);
  const prev = () => setCurrentStep(currentStep - 1);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0d6b6b] to-[#042e2e] p-8 md:p-10 rounded-[32px] shadow-xl relative overflow-hidden">
        {/* Animated Background Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[80px] -mr-20 -mt-20" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <Text className="text-white/70 text-[10px] font-black uppercase tracking-[0.3em]">Sales Sequence v4.0.2</Text>
          </div>
          <Title level={1} className="!text-white !m-0 !text-3xl font-black tracking-tighter leading-none">
            New <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">Pipeline Node</span>
          </Title>
          <Text className="text-white/40 text-lg font-medium block mt-4 max-w-xl">
            Configure a new logistics entry in the sales cycle with precision and data intelligence.
          </Text>
        </div>
        
        <div className="absolute right-6 bottom-[-30px] opacity-10 rotate-12">
          <NodeIndexOutlined style={{ fontSize: '180px', color: '#fff' }} />
        </div>
      </div>

      {/* Progress Steps - Clean & Minimal */}
      <div className="px-4 py-8">
        <Steps
          current={currentStep}
          items={steps.map(item => ({ key: item.title, title: item.title, icon: item.icon }))}
          className="modern-steps"
        />
      </div>

      {/* Form Content */}
      <Form
        form={form}
        layout="vertical"
        initialValues={{ followup: 'Yes' }}
        className="space-y-6"
      >
        {currentStep === 0 && <IdentityForm />}
        {currentStep === 1 && <ServiceForm />}
        {currentStep === 2 && <FinalizeForm followup={followup} setFollowup={setFollowup} />}

        {/* Footer Actions */}
        <Card bordered={false} className="shadow-sm">
          <div className="flex items-center justify-between">
            <Space>
              {currentStep === 0 ? (
                <Button 
                  onClick={() => onNavigate('pipeline')}
                  icon={<ArrowLeftOutlined />}
                >
                  Cancel
                </Button>
              ) : (
                <Button 
                  onClick={prev}
                  icon={<ArrowLeftOutlined />}
                >
                  Back
                </Button>
              )}
            </Space>

            <Space>
              <Button icon={<SaveOutlined />}>Save Draft</Button>
              {currentStep < steps.length - 1 ? (
                <Button 
                  type="primary" 
                  onClick={next}
                  size="large"
                  className="font-bold flex items-center gap-2"
                >
                  Continue to {steps[currentStep + 1].title} <ArrowRightOutlined />
                </Button>
              ) : (
                <Button 
                  type="primary" 
                  size="large"
                  onClick={() => onNavigate('pipeline')}
                  className="font-bold bg-[#0d6b6b]"
                >
                  Confirm & Initialize Pipeline
                </Button>
              )}
            </Space>
          </div>
        </Card>
      </Form>
    </div>
  );
}

function IdentityForm() {
  return (
    <div className="space-y-8">
      {/* Customer Info Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="sticky top-40">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-3">
              <UserOutlined className="text-xl text-[#0d6b6b]" />
            </div>
            <Title level={5} className="!text-[#0d6b6b] !font-black !m-0 mb-1 tracking-tight">Customer Configuration</Title>
            <Text className="text-gray-400 text-[12px] font-medium leading-snug block">
              Identity and organizational details for this node.
            </Text>
          </div>
        </div>
        <div className="flex-1">
          <Card bordered={false} className="shadow-sm rounded-2xl p-2">
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pipeline Number</Text>} name="pipelineNo" className="mb-0">
                  <Input placeholder="Auto-generated" disabled className="h-10 rounded-lg bg-gray-50 border-none font-bold" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Customer Name</Text>} name="customerName" rules={[{ required: true }]} className="mb-0">
                  <AntSelect 
                    showSearch 
                    placeholder="Select or Search"
                    className="h-10"
                    options={['Yuvaan Techno', 'Nirav Technologies', 'Global Exports Ltd'].map(v => ({ label: v, value: v }))}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={8}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Type</Text>} name="customerType" className="mb-0">
                  <AntSelect className="h-10" options={['New', 'Existing', 'Prospect'].map(v => ({ label: v, value: v }))} />
                </Form.Item>
              </Col>
              <Col xs={24} md={16}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">GSTIN</Text>} name="gstin" className="mb-0">
                  <Input placeholder="27AABCU9603R1ZX" className="h-10 rounded-lg" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sales Person</Text>} name="salesPerson" rules={[{ required: true }]} className="mb-0">
                  <AntSelect className="h-10" options={SALESPERSON_OPTIONS.map(v => ({ label: v, value: v }))} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Branch</Text>} name="branch" rules={[{ required: true }]} className="mb-0">
                  <AntSelect className="h-10" options={['Mumbai', 'Delhi', 'Pune', 'Chennai'].map(v => ({ label: v, value: v }))} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </div>
      </div>

      <Divider className="my-4 border-gray-100" />

      {/* Contact Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="sticky top-40">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center mb-3">
              <PlusOutlined className="text-xl text-amber-600" />
            </div>
            <Title level={5} className="!text-amber-700 !font-black !m-0 mb-1 tracking-tight">Contact Personnel</Title>
            <Text className="text-gray-400 text-[12px] font-medium leading-snug block">
              Key decision makers and leads.
            </Text>
            <div className="mt-4">
               <Button type="dashed" icon={<PlusOutlined />} className="h-10 rounded-lg border-amber-200 text-amber-600 font-bold w-full text-xs">
                  Add Contact
               </Button>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="space-y-4">
            <Card bordered={false} className="shadow-sm rounded-2xl overflow-hidden">
               <div className="bg-amber-50/30 px-5 py-2 border-b border-amber-100/50 flex justify-between items-center">
                  <Text className="text-[9px] font-black uppercase tracking-widest text-amber-600">Primary Contact</Text>
                  <Button type="text" danger icon={<DeleteOutlined />} size="small" />
               </div>
               <div className="p-5">
                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Name</Text>} required className="mb-0">
                      <Input placeholder="Full name" className="h-10 rounded-lg" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Mobile</Text>} required className="mb-0">
                      <Input placeholder="+91 XXXXX XXXXX" className="h-10 rounded-lg" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Email</Text>} className="mb-0">
                      <Input placeholder="email@company.com" className="h-10 rounded-lg" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Designation</Text>} className="mb-0">
                      <Input placeholder="Manager, CEO..." className="h-10 rounded-lg" />
                    </Form.Item>
                  </Col>
                </Row>
               </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceForm() {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="lg:w-64 flex-shrink-0">
        <div className="sticky top-40">
          <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-3">
            <NodeIndexOutlined className="text-xl text-[#0d6b6b]" />
          </div>
          <Title level={5} className="!text-[#0d6b6b] !font-black !m-0 mb-1 tracking-tight">Service Requirements</Title>
          <Text className="text-gray-400 text-[12px] font-medium leading-snug block">
            Logistics parameters and routing.
          </Text>
        </div>
      </div>
      <div className="flex-1">
        <Card bordered={false} className="shadow-sm rounded-2xl p-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Service Type</Text>} name="serviceType" rules={[{ required: true }]} className="mb-0">
                <AntSelect className="h-10" options={SERVICE_TYPE_OPTIONS.map(v => ({ label: v, value: v }))} />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Mode</Text>} name="shippingMode" rules={[{ required: true }]} className="mb-0">
                <AntSelect className="h-10" options={SHIPPING_MODE_OPTIONS.map(v => ({ label: v, value: v }))} />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Incoterm</Text>} name="incoterm" className="mb-0">
                <AntSelect className="h-10" options={INCOTERM_OPTIONS.map(v => ({ label: v, value: v }))} />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Origin</Text>} name="origin" rules={[{ required: true }]} className="mb-0">
                <AntSelect className="h-10" options={PORT_OPTIONS.map(v => ({ label: v, value: v }))} />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Destination</Text>} name="destination" rules={[{ required: true }]} className="mb-0">
                <Input placeholder="Location..." className="h-10 rounded-lg" />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Frequency</Text>} name="frequency" className="mb-0">
                <AntSelect className="h-10" options={['One Time', 'Weekly', 'Monthly'].map(v => ({ label: v, value: v }))} />
              </Form.Item>
            </Col>
          </Row>
        </Card>
      </div>
    </div>
  );
}

function FinalizeForm({ followup, setFollowup }) {
  return (
    <div className="space-y-8">
      {/* Potential Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="sticky top-40">
            <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-3">
              <ContainerOutlined className="text-xl text-[#0d6b6b]" />
            </div>
            <Title level={5} className="!text-[#0d6b6b] !font-black !m-0 mb-1 tracking-tight">Cargo & Potential</Title>
            <Text className="text-gray-400 text-[12px] font-medium leading-snug block">
              Business impact and volume.
            </Text>
          </div>
        </div>
        <div className="flex-1">
          <Card bordered={false} className="shadow-sm rounded-2xl p-6">
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Commodity</Text>} name="commodity" rules={[{ required: true }]} className="mb-0">
                  <AntSelect className="h-10" options={COMMODITY_OPTIONS.map(v => ({ label: v, value: v }))} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Weight</Text>} className="mb-0">
                  <Space.Compact style={{ width: '100%' }}>
                    <InputNumber placeholder="0" className="h-10 rounded-l-lg w-3/4" />
                    <AntSelect defaultValue="KG" className="h-10 w-1/4" options={['KG', 'MT'].map(v => ({ label: v, value: v }))} />
                  </Space.Compact>
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Close Date</Text>} className="mb-0">
                  <DatePicker className="h-10 w-full rounded-lg" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Potential (INR)</Text>} className="mb-0">
                  <InputNumber className="h-10 w-full rounded-lg" prefix="₹" placeholder="0.00" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Alisped INR</Text>} className="mb-0">
                  <InputNumber className="h-10 w-full rounded-lg" prefix="₹" placeholder="0.00" />
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Notes</Text>} className="mb-0">
                  <Input.TextArea rows={3} placeholder="Remarks..." className="rounded-lg" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </div>
      </div>

      <Divider className="my-4 border-gray-100" />

      {/* Follow-up Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="sticky top-40">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-3">
              <PlusOutlined className="text-xl text-indigo-600" />
            </div>
            <Title level={5} className="!text-indigo-700 !font-black !m-0 mb-1 tracking-tight">Sequence Follow-up</Title>
            <Text className="text-gray-400 text-[12px] font-medium leading-snug block">
              Schedule the next action.
            </Text>
          </div>
        </div>
        <div className="flex-1">
          <Card bordered={false} className="shadow-sm rounded-2xl p-6 bg-indigo-50/10 border border-indigo-100/30">
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12}>
                <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Schedule Follow Up</Text>} name="followup" required className="mb-0">
                  <AntSelect value={followup} onChange={setFollowup} className="h-10" options={['Yes', 'No'].map(v => ({ label: v, value: v }))} />
                </Form.Item>
              </Col>
              {followup === 'Yes' && (
                <>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Date</Text>} required className="mb-0">
                      <DatePicker className="h-10 w-full rounded-lg" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Action</Text>} required className="mb-0">
                      <AntSelect className="h-10" options={FOLLOWUP_ACTION_OPTIONS.map(v => ({ label: v, value: v }))} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label={<Text className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Summary</Text>} className="mb-0">
                      <Input placeholder="Note..." className="h-10 rounded-lg" />
                    </Form.Item>
                  </Col>
                </>
              )}
            </Row>
          </Card>
        </div>
      </div>
    </div>
  );
}
