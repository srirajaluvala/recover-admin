import React, { FC } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { Input, type InputProps } from 'antd'
import Error from 'src/shared/components/Error'
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'
interface InputFieldProps extends InputProps {
  name: string
}

const InputField: FC<InputFieldProps> = ({
  name,
  type,
  placeholder,
  ...props
}) => {
  const { control } = useFormContext()
  const isPassword = type === 'password'

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          {isPassword ? (
            <Input.Password
              {...field}
              placeholder={placeholder}
              status={error ? 'error' : ''}
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
              {...props}
            />
          ) : (
            <Input
              {...field}
              type={type}
              placeholder={placeholder}
              status={error ? 'error' : ''}
              {...props}
            />
          )}
          {error && <Error message={error.message || ''} />}
        </div>
      )}
    />
  )
}

export default InputField
